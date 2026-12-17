/** Optional local-only snapshot of imported PDF text; does not touch geometry scan logs. */
export function createCadTextSnapshot(p: string): string {
  return `
(defun ${p}-json-escape (value / index char output)
  (setq index 1 output "")
  (while (<= index (strlen value))
    (setq char (substr value index 1))
    (setq output
      (strcat output
        (cond
          ((= char (chr 34)) (strcat (chr 92) (chr 34)))
          ((= char (chr 92)) (strcat (chr 92) (chr 92)))
          ((= char (chr 10)) (strcat (chr 92) "n"))
          ((= char (chr 13)) (strcat (chr 92) "r"))
          ((= char (chr 9)) (strcat (chr 92) "t"))
          (T char)))
    )
    (setq index (1+ index)))
  output)

(defun ${p}-json-number (value)
  (vl-string-translate "," "." (rtos value 2 16)))

(defun ${p}-text-snapshot-record (entity / data bounds point object rotation height)
  (setq data (entget entity)
    bounds (${p}-selection-bounds (ssadd entity))
    point (cdr (assoc 10 data))
    height (if (assoc 40 data) (cdr (assoc 40 data)) 0.0)
    object (vlax-ename->vla-object entity)
    rotation (vl-catch-all-apply 'vla-get-Rotation (list object)))
  (if (vl-catch-all-error-p rotation)
    (setq rotation (if (assoc 50 data) (* 180.0 (/ (cdr (assoc 50 data)) pi)) 0.0))
    (setq rotation (* 180.0 (/ rotation pi)))
  )
  (if (and bounds point)
    (strcat
      "{\\"type\\":\\"" (${p}-json-escape (cdr (assoc 0 data))) "\\","
      "\\"value\\":\\"" (${p}-json-escape (${p}-text-content entity)) "\\","
      "\\"position\\":[" (${p}-json-number (car point)) ","
        (${p}-json-number (cadr point)) ","
        (${p}-json-number (if (caddr point) (caddr point) 0.0)) "],"
      "\\"bbox\\":[" (${p}-json-number (nth 0 bounds)) ","
        (${p}-json-number (nth 1 bounds)) ","
        (${p}-json-number (nth 2 bounds)) ","
        (${p}-json-number (nth 3 bounds)) "],"
      "\\"rotation\\":" (${p}-json-number rotation) ","
      "\\"height\\":" (${p}-json-number height) ","
      "\\"layer\\":\\"" (${p}-json-escape (cdr (assoc 8 data))) "\\","
      "\\"handle\\":\\"" (${p}-json-escape (cdr (assoc 5 data))) "\\","
      "\\"pageNumber\\":" (itoa *p2dwg-source-page*) ","
      "\\"jobId\\":\\"" (${p}-json-escape *p2dwg-job-id*) "\\","
      "\\"sourceId\\":\\"" (${p}-json-escape *p2dwg-source-id*) "\\","
      "\\"sourceFile\\":\\"" (${p}-json-escape *p2dwg-source-alias*) "\\"}"
    )
    nil))

(defun ${p}-write-text-snapshot (imported / path stream index entity data layer record count
                                           source-count first)
  ; Rebuild this job's sidecar on each run so stale snapshots cannot masquerade
  ; as current text. Include numbered PDF layers such as PDF2_Text and PDF13_Text.
  (setq path *p2dwg-text-snapshot-path* stream nil count 0 source-count 0 first T)
  (if path (setq stream (open path "w")))
  (if stream
    (progn
      (write-line "{\\"schemaVersion\\":1,\\"records\\":[" stream)
      (setq index 0)
      (while (< index (sslength imported))
        (setq entity (ssname imported index) data (entget entity)
          layer (if data (cdr (assoc 8 data)) nil))
        (if (and data
                 (member (cdr (assoc 0 data)) '("TEXT" "MTEXT"))
                 layer
                 (${p}-pdf-source-layer-p layer))
          (progn
            (setq source-count (1+ source-count))
            (setq record (${p}-text-snapshot-record entity))
            (if record
              (progn
                (if (not first) (write-line "," stream))
                (write-line record stream)
                (setq first nil count (1+ count)))))
        )
        (setq index (1+ index)))
      (write-line "]}" stream)
      (close stream)
      (${p}-batch-log
        (strcat "TEXT_SNAPSHOT_WRITTEN|PATH=" path
          "|SOURCE_TEXT=" (itoa source-count) "|RECORDS=" (itoa count)))
      (if (< count source-count)
        (${p}-batch-log
          (strcat "TEXT_SNAPSHOT_WARNING|SOURCE_" (p2dwg-pad-page *p2dwg-source-page*)
            "|SOURCE_TEXT=" (itoa source-count) "|RECORDS=" (itoa count)
            "|REASON=INCOMPLETE_TEXT_RECORDS")))
      (prompt (strcat "\\nLocal PDF text snapshot written: " path))
      T)
    (progn
      (${p}-batch-log
        (strcat "TEXT_SNAPSHOT_SKIPPED|SOURCE_" (p2dwg-pad-page *p2dwg-source-page*)
          "|PATH="
          (if path path "UNAVAILABLE")
          "|REASON=" (if (and path (findfile path)) "EXISTS" "OPEN_FAILED")))
      (${p}-batch-log
        (strcat "TEXT_SNAPSHOT_WARNING|SOURCE_"
          (p2dwg-pad-page *p2dwg-source-page*) "|REASON=SNAPSHOT_FILE_UNAVAILABLE"))
      nil))
)
`;
}
