/** Only imported, approved block definitions enter this traversal, never PDF layers or XREFs. */
export function createCadMappedAppearance(prefix: string): string {
  return `
(defun ${prefix}-approved-appearance-layer-p (name / entry found)
  (setq found nil)
  (foreach entry *p2dwg-approved-layers*
    (if (= (strcase name) (strcase (car entry))) (setq found T)))
  found)

(defun ${prefix}-set-approved-member-appearance (entity / data layer updated verified before)
  (setq data (entget entity)
        layer (cdr (assoc 8 data)))
  (if (and data layer
           (or (= layer "0") (${prefix}-approved-appearance-layer-p layer)))
    (progn
      (setq before (${prefix}-primary-pipe-geometry-data data)
            updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data))
      (setq updated (${prefix}-put-group 62 256 updated)
            updated (${prefix}-put-group 6 "BYLAYER" updated)
            updated (${prefix}-put-group 370 -1 updated))
      (if (entmod updated)
        (progn
          (entupd entity)
          (setq verified (entget entity))
          (and (= (cdr (assoc 8 verified)) layer)
               (= (cdr (assoc 62 verified)) 256)
               (= (cdr (assoc 6 verified)) "BYLAYER")
               (= (cdr (assoc 370 verified)) -1)
               (not (assoc 420 verified))
               (not (assoc 430 verified))
               (equal before (${prefix}-primary-pipe-geometry-data verified))))
        nil))
    nil))

(defun ${prefix}-style-approved-block-definition (name visited / record entity data kind layer valid count)
  (setq record (tblsearch "BLOCK" name))
  ; Never traverse external references, including the project title block.
  (if (or (null record)
          (/= 0 (logand (if (assoc 70 record) (cdr (assoc 70 record)) 0) 12))
          (member (strcase name) visited))
    nil
    (progn
      (setq visited (cons (strcase name) visited)
            entity (entnext (tblobjname "BLOCK" name))
            valid T count 0)
      (while (and entity valid)
        (setq data (entget entity) kind (cdr (assoc 0 data)) layer (cdr (assoc 8 data)))
        (if (= kind "ENDBLK")
          (setq entity nil)
          (progn
            (if (and layer (or (= layer "0") (${prefix}-approved-appearance-layer-p layer))
                     (member kind '("LINE" "LWPOLYLINE" "POLYLINE" "VERTEX" "ARC" "CIRCLE"
                       "ELLIPSE" "SPLINE" "HATCH" "SOLID" "TRACE" "3DFACE" "TEXT" "MTEXT"
                       "ATTDEF" "ATTRIB" "INSERT" "POINT")))
              (if (${prefix}-set-approved-member-appearance entity)
                (setq count (1+ count))
                (setq valid nil)))
            (if (and valid (= kind "INSERT") layer
                     (or (= layer "0") (${prefix}-approved-appearance-layer-p layer)))
              (if (not (${prefix}-style-approved-block-definition (cdr (assoc 2 data)) visited))
                (setq valid nil)))
            (setq entity (entnext entity)))))
      (if valid
        (${prefix}-batch-log
          (strcat "APPROVED_BLOCK_APPEARANCE_VERIFIED|BLOCK=" name
            "|BYLAYER_MEMBERS=" (itoa count) "|UNKNOWN_LAYERS=RETAINED|GEOMETRY=UNCHANGED")))
      valid)))

(defun ${prefix}-strip-pdf-layer-prefix (name / normalized index)
  (setq normalized (if name (strcase name) "")
        index 4)
  (if (and (>= (strlen normalized) 5)
           (= (substr normalized 1 3) "PDF")
           (/= (substr normalized 1 9) "PDF_DONE_"))
    (progn
      (while (and (<= index (strlen normalized))
                  (wcmatch (substr normalized index 1) "#"))
        (setq index (1+ index)))
      (if (and (< index (strlen normalized))
               (= (substr normalized index 1) "_"))
        (substr name (1+ index))
        nil))
    nil))

(defun ${prefix}-lookup-approved-layer-color (target-name / entry found)
  (setq found nil)
  (foreach entry *p2dwg-approved-layers*
    (if (and (null found) (= (strcase target-name) (strcase (car entry))))
      (setq found (cadr entry))))
  found)

(defun ${prefix}-approved-layer-color-for (layer-name / suffix upper found)
  (setq found nil)
  (if (and layer-name
           (/= (strcase layer-name) "0")
           (not (wcmatch layer-name "*|*")))
    (progn
      (setq found (${prefix}-lookup-approved-layer-color layer-name))
      (if (null found)
        (progn
          (setq suffix (${prefix}-strip-pdf-layer-prefix layer-name))
          (if suffix
            (progn
              (setq found (${prefix}-lookup-approved-layer-color suffix))
              (if (null found)
                (progn
                  (setq upper (strcase suffix))
                  (cond
                    ((wcmatch upper "*BORDER*,*TITLE*,*GRID*,*CUTLINE*,*REVISION*,*REV")
                      nil)
                    ((or (= upper "EQUIPMENT") (= upper "EQUIP"))
                      (setq found (${prefix}-lookup-approved-layer-color "f_Equip")))
                    ((or (= upper "INSTRUMENT") (= upper "INSTRUMENT OPC") (= upper "INST")
                         (= upper "CAPILLARY"))
                      (setq found (${prefix}-lookup-approved-layer-color "f_Inst")))
                    ((or (= upper "PIPE_INLINE") (= upper "INLINE"))
                      (setq found (${prefix}-lookup-approved-layer-color "f_Pipe_Inline")))
                    ((or (= upper "TEXT") (= upper "GEN_TEXT") (= upper "GENTEXT")
                         (= upper "NOTES") (= upper "LABELS"))
                      (setq found (${prefix}-lookup-approved-layer-color "f_gen_Text")))
                    ((or (wcmatch upper "*UTILITY*") (wcmatch upper "*UTYLITY*"))
                      (setq found (or (${prefix}-lookup-approved-layer-color "f_Pipe_Sec")
                                      (${prefix}-lookup-approved-layer-color "f_Pipe_Util"))))
                    ((or (= upper "ELECTRICITY") (= upper "ELEC"))
                      (setq found (or (${prefix}-lookup-approved-layer-color "f_Elec")
                                      (${prefix}-lookup-approved-layer-color "f_Inst"))))
                    ((or (= upper "PIPING") (= upper "PIPING OPC") (= upper "LINES"))
                      (setq found (${prefix}-lookup-approved-layer-color "f_Pipe_Pri"))))))))))
      (if (and (null found) (${prefix}-primary-process-pipe-source-layer-p layer-name))
        (setq found (${prefix}-lookup-approved-layer-color "f_Pipe_Pri")))))
  found)

(defun ${prefix}-set-approved-layer-colour (layer color / layer-entity layer-data existing-color signed-color updated verified)
  (setq layer-entity (tblobjname "LAYER" layer))
  (if layer-entity
    (progn
      (setq layer-data (entget layer-entity)
            existing-color (if (assoc 62 layer-data) (cdr (assoc 62 layer-data)) 7)
            signed-color (if (< existing-color 0) (- color) color)
            updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) layer-data)
            updated (${prefix}-put-group 62 signed-color updated))
      (and
        (entmod updated)
        (setq verified (entget layer-entity))
        (= (cdr (assoc 62 verified)) signed-color)
        (not (assoc 420 verified))
        (not (assoc 430 verified))))
    nil)
)

(defun ${prefix}-set-entity-by-layer-colour (entity data / updated verified)
  (setq updated (vl-remove-if '(lambda (pair) (member (car pair) '(420 430))) data)
        updated (${prefix}-put-group 62 256 updated))
  (and
    (entmod updated)
    (progn
      (entupd entity)
      (setq verified (entget entity)))
    (= (cdr (assoc 62 verified)) 256)
    (not (assoc 420 verified))
    (not (assoc 430 verified)))
)

(defun ${prefix}-apply-approved-layer-colours
       (selection / index entity data layer color updated-layers checked-layers
                     layer-count entity-count unmatched-count failure-count)
  (setq index 0 updated-layers nil checked-layers nil layer-count 0
        entity-count 0 unmatched-count 0 failure-count 0)
  (if (and selection *p2dwg-approved-layers*)
    (progn
      (while (< index (sslength selection))
        (setq entity (ssname selection index)
              data (entget entity)
              layer (if (assoc 8 data) (cdr (assoc 8 data)) nil)
              color (if layer (${prefix}-approved-layer-color-for layer) nil))
        (if color
          (progn
            (if (not (member (strcase layer) checked-layers))
              (progn
                (setq checked-layers (cons (strcase layer) checked-layers))
                (if (${prefix}-set-approved-layer-colour layer color)
                  (setq layer-count (1+ layer-count)
                        updated-layers (cons (strcase layer) updated-layers))
                  (setq failure-count (1+ failure-count)))))
            (if (member (strcase layer) updated-layers)
              (if (${prefix}-set-entity-by-layer-colour entity data)
                (setq entity-count (1+ entity-count))
                (setq failure-count (1+ failure-count)))))
          (setq unmatched-count (1+ unmatched-count)))
        (setq index (1+ index)))))
  (${prefix}-batch-log
    (strcat "APPROVED_LAYER_COLOURS_APPLIED|LAYERS=" (itoa layer-count)
      "|ENTITIES_BYLAYER=" (itoa entity-count)
      "|UNMATCHED_RETAINED=" (itoa unmatched-count)
      "|VERIFY_FAILED=" (itoa failure-count)
      "|TRACING_SETUP=SKIPPED"))
  (if (> failure-count 0)
    (p2dwg-raise
      "Approved PDF layer colours could not be verified. This page was not saved."))
  entity-count)
`;
}
