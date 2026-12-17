import { CAD_PAGE_IDENTITY_XDATA_CHECKS } from './cad-page-identity.ts';

/** Page processing stays in the initially blank working drawing's namespace. */
export function createCadPageExecution(documentNumber: number, pageCount: number, basic = false): string {
  const token = String(documentNumber).padStart(2, '0');
  const prefix = `p2dwg${token}`;
  const identityChecks = CAD_PAGE_IDENTITY_XDATA_CHECKS.map(({ xdataIndex, global }) =>
    `(= (cdr (nth ${xdataIndex} app-data)) ${global})`,
  ).join('\n    ');
  return `
(defun ${prefix}-review-text-style (/ style-name style-spec style-entity)
  (setq style-name *p2dwg-approved-text-style-name*
        style-spec
          (vl-some
            '(lambda (entry)
              (if (= (strcase (car entry)) (strcase style-name)) entry))
            *p2dwg-approved-text-styles*))
  (if (or (null style-name) (null style-spec))
    nil
    (progn
      (if (null (tblsearch "STYLE" style-name))
        (if (not (entmake
          (list
            '(0 . "STYLE")
            '(100 . "AcDbSymbolTableRecord")
            '(100 . "AcDbTextStyleTableRecord")
            (cons 2 style-name)
            '(70 . 0)
            (cons 40 (nth 1 style-spec))
            (cons 41 (nth 2 style-spec))
            (cons 50 (nth 3 style-spec))
            '(71 . 0)
            '(42 . 2.5)
            (cons 3 (nth 4 style-spec))
            (cons 4 (nth 5 style-spec)))))
          (p2dwg-raise "Could not create the approved Arial Narrow review-text style.")))
      (and
        (p2dwg${token}-find-text-font (nth 4 style-spec))
        (p2dwg${token}-arial-style))))
)

(defun ${prefix}-review-text-layer ()
  (if (null (tblsearch "LAYER" "PDF_TEXT_REVIEW"))
    (if (not
      (entmake
        (list
          '(0 . "LAYER")
          '(100 . "AcDbSymbolTableRecord")
          '(100 . "AcDbLayerTableRecord")
          '(2 . "PDF_TEXT_REVIEW")
          '(70 . 0)
          '(62 . 8)
          '(6 . "CONTINUOUS")
          '(370 . -3))))
      (p2dwg-raise "Could not create the PDF_TEXT_REVIEW layer.")))
  T)

(defun ${prefix}-review-text-string-pairs (value / parts)
  (setq parts nil)
  (while (> (strlen value) 240)
    (setq parts (append parts (list (cons 3 (substr value 1 240))))
          value (substr value 241)))
  (append parts (list (cons 1 value)))
)

(defun ${prefix}-editable-text-excluding-review (selection / index entity data result)
  (setq result (ssadd))
  (if selection
    (progn
      (setq index 0)
      (while (< index (sslength selection))
        (setq entity (ssname selection index)
              data (entget entity))
        (if (/= (strcase (if (assoc 8 data) (cdr (assoc 8 data)) ""))
                "PDF_TEXT_REVIEW")
          (ssadd entity result))
        (setq index (1+ index)))))
  result
)

(defun ${prefix}-create-review-text (page / page-data spans span text x y width height confidence
                                          source rect style-result layer-result entity
                                          created skipped low-confidence old-layer)
  (setq page-data (assoc page *p2dwg-review-text-pages*)
        spans (if page-data (cadr page-data) nil)
        created 0 skipped 0 low-confidence 0)
  (if (null spans)
    (${prefix}-batch-log
      (strcat "PDF_TEXT_REVIEW|PAGE=" (itoa page)
        "|CREATED=0|SOURCE_SPANS=0|REASON=NO_EXTRACTED_TEXT_OR_OCR"))
    (progn
      (setq style-result (${prefix}-review-text-style))
      (if (not style-result)
        (${prefix}-batch-log
          (strcat "PDF_TEXT_REVIEW|PAGE=" (itoa page)
            "|CREATED=0|SOURCE_SPANS=" (itoa (length spans))
            "|REASON=ARIAL_NARROW_FONT_UNAVAILABLE"))
        (progn
          (${prefix}-review-text-layer)
          (setq old-layer (getvar "CLAYER"))
          (if (= (strcase old-layer) "PDF_TEXT_REVIEW") (setvar "CLAYER" "0"))
          (setq rect *p2dwg-target-page-rect*)
          (foreach span spans
            (setq text (car span)
                  x (cadr span)
                  y (caddr span)
                  width (cadddr span)
                  height (nth 4 span)
                  confidence (nth 5 span)
                  source (nth 6 span))
            (if (and (= source "OCR") (< confidence 80.0))
              (setq low-confidence (1+ low-confidence))
              (if (and
                    rect
                    (= (type text) 'STR)
                    (> (strlen text) 0)
                    (numberp x) (numberp y) (numberp width) (numberp height)
                    (> width 0.0) (> height 0.0))
                (progn
                  (setq x (+ (car rect) (* x (caddr rect)))
                        y (+ (cadr rect) (* (- 1.0 y) (cadddr rect)))
                        width (max (* width (caddr rect)) (* height (cadddr rect) 1.4))
                        height (max 0.5 (* height (cadddr rect))))
                  (setq entity
                    (entmake
                      (append
                        (list
                          '(0 . "MTEXT")
                          '(100 . "AcDbEntity")
                          '(8 . "PDF_TEXT_REVIEW")
                          '(100 . "AcDbMText")
                          (cons 10 (list x y 0.0))
                          (cons 40 height)
                          (cons 41 width)
                          '(71 . 1)
                          '(72 . 1)
                          (cons 7 *p2dwg-approved-text-style-name*))
                        (${prefix}-review-text-string-pairs text))))
                  (if entity
                    (progn
                      (${prefix}-tag-page-entity (entlast))
                      (setq created (1+ created)))
                    (setq skipped (1+ skipped))))
                (setq skipped (1+ skipped)))))
          (if (/= old-layer "PDF_TEXT_REVIEW") (setvar "CLAYER" old-layer))
          (if (not (${prefix}-set-layer-state "PDF_TEXT_REVIEW" nil nil))
            (p2dwg-raise "Could not keep OCR text isolated on the off PDF_TEXT_REVIEW layer."))
          (${prefix}-batch-log
            (strcat "PDF_TEXT_REVIEW|PAGE=" (itoa page)
              "|CREATED=" (itoa created)
              "|LOW_CONFIDENCE_SKIPPED=" (itoa low-confidence)
              "|INVALID_SKIPPED=" (itoa skipped)
              "|LAYER=PDF_TEXT_REVIEW|STATE=OFF|STYLE="
              *p2dwg-approved-text-style-name*
              "|ORIGINAL_GEOMETRY=UNCHANGED")))))
  )
  created)

(defun ${prefix}-job-entity-matches (entity / data record app-data)
  (setq data (entget entity '("PIDPAGE")))
  (setq record (assoc -3 data))
  (setq app-data (if record (car (cdr record)) nil))
  (and app-data
    (= (car app-data) "PIDPAGE")
    ${identityChecks})
)

(defun ${prefix}-verify-job-entities (selection / index entity checked valid)
  (setq index 0 checked 0 valid T)
  (while (and selection (< index (sslength selection)) valid)
    (setq entity (ssname selection index))
    (if (entget entity)
      (progn
        (setq checked (1+ checked))
        (if (not (${prefix}-job-entity-matches entity))
          (setq valid nil))))
    (setq index (1+ index)))
  (and valid (> checked 0))
)

(defun ${prefix}-run-pdfimport (pdfPath page / cmdResult)
  ; Use synchronous command-s (or vl-cmdf) inside vl-catch-all-apply: legacy
  ; (command ...) calls can unwind vl-catch-all-apply with nil after PDFIMPORT.
  (setq cmdResult
    (if (boundp 'command-s)
      (vl-catch-all-apply 'command-s
        (list "_.-PDFIMPORT" "_File" pdfPath (itoa page) '(0.0 0.0 0.0) 1.0 0.0))
      (vl-catch-all-apply 'vl-cmdf
        (list "_.-PDFIMPORT" "_File" pdfPath (itoa page) '(0.0 0.0 0.0) 1.0 0.0))))
  (if (vl-catch-all-error-p cmdResult)
    (p2dwg-raise
      (strcat "PDFIMPORT command failed: " (vl-catch-all-error-message cmdResult))))
  (if (wcmatch (strcase (getvar "CMDNAMES")) "*PDFIMPORT*")
    (p2dwg-raise "PDFIMPORT did not finish after rotation. No page was saved."))
  T
)

(defun ${prefix}-run-page (pdfPath page outputPath scaleFactor scaleMode
                           jobId sourceId sourceFile sourceName sourceHash workingPath
                           pageWidthMm pageHeightMm targetWidthMm targetHeightMm /
                           currentDoc beforeEntity importedEntities
                           pipeConfirmed reviewConfirmed allEditableText oldOsMode
                           recoveryPath rollbackResult expectedFullName actualFullName
                           finalPageResult
                           identityResult saveConfirmationLine)
  (setq currentDoc (vla-get-ActiveDocument (vlax-get-acad-object)))
  (if (findfile outputPath)
    (p2dwg-raise "Output appeared after queueing. It will not be overwritten."))
  (setq *p2dwg-batch-directory* (vl-filename-directory pdfPath))
  (setq *p2dwg-entity-map-path*
    (strcat (vl-filename-directory outputPath) "/AUTOCAD_ENTITY_MAP.log"))
  (setq *p2dwg-geometry-scan-path*
    (strcat (vl-filename-directory outputPath) "/AUTOCAD_GEOMETRY_SCAN.log"))
  (setq *p2dwg-text-snapshot-path*
    (strcat (vl-filename-directory outputPath) "/"
      (vl-filename-base outputPath) "_LOCAL_TEXT_POSITION_SNAPSHOT.json"))
  (setq *p2dwg-source-alias* sourceFile)
  (setq *p2dwg-source-id* sourceId)
  (setq *p2dwg-source-name* sourceName)
  (setq *p2dwg-source-hash* (strcase sourceHash))
  (setq *p2dwg-job-id* jobId)
  (setq *p2dwg-source-page* page)
  (setq *p2dwg-scale-status* "UNVERIFIED")
  (setq *p2dwg-pipe-sequence* 0)
  (setvar "FILEDIA" 0)
  (setvar "CMDECHO" 1)
  (setq oldOsMode (getvar "OSMODE"))
  (setvar "OSMODE" 0)
  (setvar "TILEMODE" 1)
  ${basic ? `(${prefix}-batch-log "CONVERSION_MODE|BASIC_PDF|LEGENDS_SETUP_SKIPPED|BLOCK_REPLACEMENT_DISABLED")` : `(setq *p2dwg-stage* "APPROVED_STANDARDS")
  (${prefix}-apply-approved-cad-standards)
  (${prefix}-batch-log (strcat "MAPPING_PREFLIGHT|BLOCKS="
    (itoa (length *p2dwg-approved-symbols*)) "|TEXT_STYLES="
    (itoa (length *p2dwg-approved-text-styles*))
    "|TEXT_STYLE_SOURCE=" *p2dwg-approved-text-style-source*))
  (if (null *p2dwg-approved-symbols*)
    (progn
      (initget "Yes No")
      (if (/= (getkword "\\nNo compatible approved blocks are available. This run can only retain RAW PDF geometry. Continue a raw-only test? [Yes/No] <No>: ") "Yes")
        (p2dwg-raise "No approved blocks for this discipline/project. Approve compatible Legends Library symbols before a mapped CAD test."))))`}
  (setq *p2dwg-stage* "PDFIMPORT_START")
  (${prefix}-batch-log
    (strcat "PDFIMPORT_START|jobId=" jobId "|sourceId=" sourceId
      "|sourceFile=" sourceFile "|sourceSha256=" (strcase sourceHash)
      "|page=" (itoa page)))
  (${prefix}-batch-log
    (strcat "PDFIMPORT_SOURCE|jobId=" jobId "|sourceId=" sourceId
      "|sourceFile=" sourceFile "|sourceName=" sourceName
      "|sourceSha256=" (strcase sourceHash) "|page=" (itoa page)))
  (${prefix}-batch-log (strcat "IMPORT_STARTED|SOURCE_${token}.pdf|" (itoa page)))
  (prompt (strcat "\\nImporting PDF page " (itoa page) " of ${pageCount}..."))
  (setq beforeEntity (entlast))
  ; Import synchronously in native PDF-inch units, then uniformly scale the complete page.
  (setq *p2dwg-stage* "PDFIMPORT_EXECUTE")
  (${prefix}-run-pdfimport pdfPath page)
  (setvar "OSMODE" oldOsMode)
  (setq *p2dwg-stage* "PDFIMPORT_COLLECT_ENTITIES")
  (setq importedEntities (${prefix}-collect-imported-entities beforeEntity))
   (${prefix}-batch-log
     (strcat "PDFIMPORT_CONTENT|jobId=" jobId "|sourceId=" sourceId
       "|page=" (itoa page)
       "|editableEntities="
       (itoa (if importedEntities (sslength importedEntities) 0))
       "|createdEntityTypes="
       (vl-princ-to-string *p2dwg-last-import-types*)))
  (if (null importedEntities)
     (progn
       (${prefix}-batch-log
         (strcat "PDFIMPORT_NO_EDITABLE_VECTORS|jobId=" jobId
           "|sourceId=" sourceId "|page=" (itoa page)
           "|createdEntityTypes="
           (vl-princ-to-string *p2dwg-last-import-types*)))
       (p2dwg-raise
         (strcat "PDFIMPORT produced no editable CAD geometry. This page may contain only raster images or underlays, or unsupported PDF entities. It was not saved as a blank DWG. Imported entity types: "
           (vl-princ-to-string *p2dwg-last-import-types*)))))
  ${basic ? '; Basic mode retains imported layers, colours and text styles.' : `(${prefix}-normalize-pdf-import-layers importedEntities)
  (${prefix}-standardize-imported-text importedEntities nil)`}
  (setq *p2dwg-stage* "PDFIMPORT_CALIBRATE")
  (${prefix}-calibrate-import importedEntities scaleFactor scaleMode
    pageWidthMm pageHeightMm targetWidthMm targetHeightMm)
  (${prefix}-create-review-text page)
  ${basic ? `(if (= (strcase *p2dwg-scale-status*) "APPLIED")
    (progn
      (setq *p2dwg-scale-status* "VERIFIED")
      (${prefix}-batch-log
        (strcat "SCALE_VERIFIED|" *p2dwg-source-alias* "|"
          (itoa *p2dwg-source-page*)
          "|METHOD=BASIC_FIXED_SHEET_TITLE_BLOCK_FIT|SHEET_PRIMARY=841x594"))))` : ''}
  (${prefix}-batch-log (strcat "IMPORT_COMPLETED|SOURCE_${token}.pdf|"
    (itoa page) "|ENTITIES=" (itoa (sslength importedEntities))))
  (${prefix}-batch-log
    (strcat "PDFIMPORT_DONE|jobId=" jobId "|sourceId=" sourceId
      "|sourceFile=" sourceFile "|sourceSha256=" (strcase sourceHash)
      "|page=" (itoa page) "|entities=" (itoa (sslength importedEntities))))
  (${prefix}-record-mapping importedEntities "RAW" nil nil)
  (setq *p2dwg-stage* "SCALE_APPLIED")
  (vl-catch-all-apply 'vl-cmdf (list "_.ZOOM" "_Extents"))
  (setq *p2dwg-stage* "PRE_SAVE_REVIEW")
  (${prefix}-batch-log
    (strcat "CONFIDENTIALITY_REDACTION_DISABLED|jobId=" jobId
      "|SOURCE_DETAILS_RETAINED"))
  (prompt
    "\\nRunner will not delete source entities. Company/client details may remain; review before sharing.")
  ${basic ? `(setq *p2dwg-stage* "BASIC_LAYER_COLOURS")
  (${prefix}-batch-log
    (strcat "BASIC_LAYER_COLOUR_STANDARDS|COUNT="
      (itoa (length *p2dwg-approved-layers*))))
  (${prefix}-apply-approved-layer-colours importedEntities)
  (setq *p2dwg-stage* "BASIC_VALVE_MASKS")
  (${prefix}-batch-log
    (strcat "BASIC_VALVE_MASK_STANDARDS|COUNT="
      (itoa (length *p2dwg-basic-valve-masks*))))
  (${prefix}-mask-confirmed-basic-valves importedEntities)
  (setq reviewConfirmed nil)
  (${prefix}-batch-log "BASIC_PDF_GEOMETRY_RETAINED|COMPANY_MAPPING=NOT_APPLIED|LAYER_COLOURS=APPROVED_ONLY|VALVE_MASKS=CONFIRMED_ONLY|VISUAL_REVIEW=PENDING")` : `(setq *p2dwg-stage* "APPROVED_BLOCK_REVIEW")
       (${prefix}-review-approved-blocks importedEntities)
        ; iComputerLink is a client signal linetype, not the approved output style.
        ; Map its imported line/circle geometry to f_Inst so it inherits the
        ; approved continuous signal appearance while preserving coordinates.
        (setq *p2dwg-stage* "AUTO_SOFTWARE_SIGNAL_LAYER_MAPPING")
        (${prefix}-auto-map-software-signal-lines importedEntities)
        ; Exact EDE identity plus connected geometry also works when PDFIMPORT
        ; discarded every meaningful source layer/linetype name.
        (setq *p2dwg-stage* "AUTO_EDE_TOPOLOGY_ROUTE_MAPPING")
        (${prefix}-auto-map-ede-routes importedEntities)
        ; Main process piping is continuous linework, not a block. Map only
        ; recognized ProcessLine or exact PDF_f_Pipe_Pri source linework after
        ; scale and symbol review. Generic PDF layers are not pipe identity.
        (setq *p2dwg-stage* "AUTO_PRIMARY_PIPE_LAYER_MAPPING")
        (${prefix}-auto-map-primary-pipe-lines importedEntities)
        ; Pipe Run tagging is a separate optional operation, not a required
        ; per-page layer-number prompt in the PDF conversion batch.
       (setq pipeConfirmed T)
       ; Geometry matching inserts only unique high-confidence block overlays.
       ; Unmatched source remains visible and is saved as NEEDS_REVIEW; the
       ; batch queue continues so later pages are not lost to a review prompt.
       (setq *p2dwg-stage* "AUTO_SYMBOL_REVIEW")
        (${prefix}-batch-log
          (strcat "GEOMETRY_SCAN_DONE|jobId=" jobId "|sourceId=" sourceId
            "|sourceFile=" sourceFile "|page=" (itoa page)))
       (setq reviewConfirmed nil)
       (prompt
         "\\nAutomatic block placement finished. Unmatched or unlinked items remain visible for review; this page will be saved NEEDS_REVIEW and the queue will continue.")
        ; Apply Legends text style after geometry review; only loose TEXT/MTEXT
        ; receive the approved general text layer. Attributes keep their owner.
        (setq *p2dwg-stage* "SAVE_STANDARDIZE_TEXT")
        (setq allEditableText
          (${prefix}-editable-text-excluding-review
            (ssget "_X" '((0 . "TEXT,MTEXT,ATTRIB")))))
        (${prefix}-standardize-imported-text allEditableText T)
        (setq *p2dwg-stage* "SAVE_FINALIZE_SOURCE_LAYERS")
       (${prefix}-finalize-source-layer-states)
        ; Layer Continuous alone is insufficient when an entity still carries
        ; an explicit PDF_IMPORT linetype. Verify effective appearance per page.
        (setq *p2dwg-stage* "SAVE_VERIFY_PRIMARY_PIPE_CONTINUOUS")
        (${prefix}-verify-primary-pipe-continuous importedEntities)`}
        (setq *p2dwg-stage* "SAVE_VERIFY_ENTITY_IDENTITY")
        ; Stamp after all text/layer entmod passes so those edits cannot strip
        ; the source/page XData used by the save identity guard.
        (${prefix}-stamp-page importedEntities)
        (${prefix}-batch-log
          (strcat "PAGE_IDENTITY_STAMPED|jobId=" jobId
            "|sourceId=" sourceId "|page=" (itoa page)
            "|entities=" (itoa (sslength importedEntities))))
       (setq identityResult
          (vl-catch-all-apply
            '(lambda () (${prefix}-verify-job-entities importedEntities))
            nil))
       (if (or (vl-catch-all-error-p identityResult) (not identityResult))
         (progn
           (setq *p2dwg-failure-state* "FAILED")
           (p2dwg-raise
             (strcat "Imported entity identity does not match job " jobId
               ". The page was not saved under the requested output name."))))
        (setq *p2dwg-stage* "SAVE_VERIFY_SCALE")
        (if (/= (strcase *p2dwg-scale-status*) "VERIFIED")
         (p2dwg-raise "Final DWG save blocked because its automatic scale plan failed."))
        (setq *p2dwg-stage* "SAVE_OUTPUT_PREFLIGHT")
       (if (findfile outputPath)
         (p2dwg-raise "Output already exists. No DWG was overwritten."))
        (setq *p2dwg-stage* "SAVEAS_EXECUTE")
        (${prefix}-batch-log
          (strcat "SAVEAS_START|jobId=" jobId "|sourceId=" sourceId
            "|sourceFile=" sourceFile "|sourceSha256=" (strcase sourceHash)
            "|page=" (itoa page) "|outputDwg="
            (strcat (vl-filename-base outputPath) ".dwg")))
       (vla-SaveAs currentDoc outputPath)
        (setq *p2dwg-stage* "SAVEAS_VERIFY_IDENTITY")
       (setq identityResult
         (vl-catch-all-apply
           '(lambda ()
             (setq expectedFullName
               (strcase (vl-string-translate "/" (chr 92) outputPath)))
             (setq actualFullName
               (strcase (vl-string-translate "/" (chr 92)
                 (vla-get-FullName currentDoc))))
             (and (findfile outputPath)
               (= expectedFullName actualFullName)
               (${prefix}-verify-job-entities importedEntities)))
           nil))
       (if (or (vl-catch-all-error-p identityResult) (not identityResult))
         (progn
           (setq *p2dwg-failure-state* "FAILED")
           (setq *p2dwg-failure-message*
             (strcat "Saved drawing identity check failed for " jobId))
           (setq recoveryPath
             (p2dwg-next-working-path
               (vl-filename-directory outputPath)
               (strcat (vl-filename-base outputPath) "_identity_failed")))
           (setq rollbackResult
             (vl-catch-all-apply 'vla-SaveAs (list currentDoc recoveryPath)))
           (if (not (vl-catch-all-error-p rollbackResult))
             (if (findfile outputPath)
               (if (vl-file-delete outputPath)
                 (${prefix}-batch-log
                   (strcat "IDENTITY_ROLLBACK|jobId=" jobId "|OUTPUT_REMOVED"))
                 (${prefix}-batch-log
                   (strcat "IDENTITY_ROLLBACK_FAILED|jobId=" jobId
                     "|OUTPUT_RETAINED_AS_FAILED")))
             (${prefix}-batch-log
               (strcat "IDENTITY_ROLLBACK_FAILED|jobId=" jobId
                 "|RECOVERY=" recoveryPath)))
            (p2dwg-raise *p2dwg-failure-message*))))
        (setq *p2dwg-stage* "SAVEAS_CONFIRMATION")
        (setq saveConfirmationLine
          (strcat "SAVEAS_CONFIRMED|jobId=" jobId "|sourceId=" sourceId
            "|sourceFile=" sourceFile "|sourceSha256=" (strcase sourceHash)
            "|page=" (itoa page) "|outputDwg="
            (strcat (vl-filename-base outputPath) ".dwg")))
        (${prefix}-batch-log saveConfirmationLine)
        (p2dwg-add-save-confirmation saveConfirmationLine)
         (${prefix}-batch-log
           (strcat "DWG_REOPEN_VERIFICATION_PENDING|jobId=" jobId
             "|sourceId=" sourceId "|page=" (itoa page)
             "|outputDwg=" (strcat (vl-filename-base outputPath) ".dwg")
             "|reason=Windows_AutoCAD_reopen_check_not_run"))
       (${prefix}-batch-log
         (strcat "SAVED|jobId=" jobId "|sourceId=" sourceId
           "|sourceFile=" sourceFile "|sourceName=" sourceName
           "|sourceSha256=" (strcase sourceHash)
           "|SOURCE_${token}.pdf|" (itoa page) "|" outputPath
           "|SCALE=" *p2dwg-scale-status* "|"
           (rtos *p2dwg-effective-scale* 2 8)
           "|REVIEW=" (if reviewConfirmed "PASS" "NEEDS_REVIEW")))
        (setq finalPageResult (if reviewConfirmed T "NEEDS_REVIEW"))
        (setq *p2dwg-stage* "SAVEAS_RETURN")
       (prompt (strcat "\\nSaved native DWG: " outputPath))
        finalPageResult
)

(defun c:PDF2DWG${token} (/ pdfPath runnerPath result)
  (setq pdfPath (getfiled "Select SOURCE_${token}.pdf from the extracted runner folder" "" "pdf" 0))
  (if pdfPath
    (progn
      (setq runnerPath (strcat (vl-filename-directory pdfPath) "/RUN_BATCH.lsp"))
      (if (findfile runnerPath)
        (progn
          (load runnerPath)
          (setq *p2dwg-failure-message* nil)
          (setq result (vl-catch-all-apply 'p2dwg-start
            (list '((${documentNumber} ${pageCount})) pdfPath)))
          (if (vl-catch-all-error-p result)
            (prompt (strcat "\\nBatch not started: " (p2dwg-error-message result))))
        )
        (prompt "\\nMissing RUN_BATCH.lsp. Extract the complete kit into one folder.")
      )
    )
  )
  (princ)
)
(princ "\\nLoaded PDF2DWG${token} (single working drawing page worker).")
(princ)
`;
}
