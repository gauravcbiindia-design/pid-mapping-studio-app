;;; PID_Scale.lsp
;;; Load with APPLOAD, then run: PIDSCALE
;;; Test only on a COPY of the drawing.
;;; This helper is standalone; it does not modify the app's generated runner.
;;; Live AutoCAD testing is still required.

(vl-load-com)

(defun c:PIDSCALE
  (/ *error* doc undoOpen scaleAttempted scaleCompleted
     ss pageConfirmed pick ref data measured known factor after
     tolerance i locked layerName layerRec flags applyScale relativeError)

  (defun *error* (msg)
    (if undoOpen
      (progn
        (vl-catch-all-apply 'vla-EndUndoMark (list doc))
        (setq undoOpen nil)
      )
    )
    (princ "\nScale NOT VERIFIED.")
    (if (or scaleAttempted scaleCompleted)
      (princ
        "\nThe SCALE command may have changed the drawing. Inspect it; if it changed, run UNDO once immediately."
      )
    )
    (if msg
      (princ (strcat "\nAutoCAD message: " msg))
    )
    (princ)
  )

  (setq doc
    (vla-get-ActiveDocument (vlax-get-acad-object))
  )
  ;; Relative difference allowed between the requested and measured length.
  ;; 0.001 = 0.1 percent.
  (setq tolerance 0.001)

  (princ
    "\nSelect ONLY the imported geometry for one PDF page. Test on a COPY."
  )
  (setq ss (ssget))

  (if (null ss)
    (princ "\nNothing selected. No changes made.")
    (progn
      ;; The helper cannot identify PDF page ownership, so require an explicit
      ;; confirmation before it can scale the selection set.
      (initget "Yes No")
      (setq pageConfirmed
        (getkword
          "\nDoes this selection contain ONLY one PDF page's imported geometry? [Yes/No] <No>: "
        )
      )

      (if (/= pageConfirmed "Yes")
        (princ "\nNot confirmed. No changes made.")
        (progn
          ;; Check every selected object's layer before changing anything.
          (setq i 0
                locked nil)
          (repeat (sslength ss)
            (setq data (entget (ssname ss i)))
            (setq layerName (if data (cdr (assoc 8 data)) nil))
            (setq layerRec
              (if layerName
                (tblsearch "LAYER" layerName)
                nil
              )
            )
            (setq flags
              (if layerRec
                (cdr (assoc 70 layerRec))
                nil
              )
            )

            ;; Group 70 bit 4 marks a locked layer.
            ;; Missing entity/layer data also stops the operation.
            (if
              (or (null data)
                  (null layerRec)
                  (not (numberp flags))
                  (/= 0 (logand 4 flags)))
              (setq locked T)
            )
            (setq i (1+ i))
          )

          (if locked
            (princ
              "\nA selected object has a locked layer or invalid layer data. No changes made."
            )
            (progn
              (setq pick
                (entsel
                  "\nSelect a straight LINE whose true length is independently known: "
                )
              )
              (setq ref (if pick (car pick) nil))

              (if
                (not
                  (and ref
                       (ssmemb ref ss)
                       (= "LINE" (cdr (assoc 0 (entget ref)))))
                )
                (princ
                  "\nReference must be a straight LINE in the selection. No changes made."
                )
                (progn
                  (setq data (entget ref))
                  (setq measured
                    (distance
                      (cdr (assoc 10 data))
                      (cdr (assoc 11 data))
                    )
                  )

                  (if (<= measured 1e-9)
                    (princ "\nZero-length reference. No changes made.")
                    (progn
                      (princ
                        "\nUse the actual known length of this line, in the target drawing's units."
                      )
                      (princ
                        "\nFor a verified A1 landscape outer border, use 841 mm for a horizontal edge or 594 mm for a vertical edge."
                      )
                      (princ
                        "\nUse these values only if the selected line is the actual outer border and the target drawing units are millimetres; do not use an inner title-block line."
                      )
                      (initget 7)
                      (setq known
                        (getreal
                          "\nKnown real length in target drawing units: "
                        )
                      )
                      (setq factor (/ known measured))

                      (princ
                        (strcat
                          "\nCurrent reference length: " (rtos measured 2 6)
                          "\nProposed scale factor: " (rtos factor 2 8)
                          "\nAllowed relative difference: 0.1 percent."
                        )
                      )

                      (initget "Yes No")
                      (setq applyScale
                        (getkword
                          "\nApply this scale factor to the ENTIRE selection? [Yes/No] <No>: "
                        )
                      )

                      (if (/= applyScale "Yes")
                        (princ "\nScale cancelled. No changes made.")
                        (progn
                          (vla-StartUndoMark doc)
                          (setq undoOpen T
                                scaleAttempted T)

                          ;; The LINE start is the scale base point.
                          ;; Convert its WCS point to the current UCS.
                          (command-s
                            "_.SCALE"
                            ss
                            ""
                            "_non"
                            (trans (cdr (assoc 10 data)) 0 1)
                            factor
                          )
                          (setq scaleAttempted nil
                                scaleCompleted T)

                          ;; This checks that SCALE applied the entered factor.
                          ;; It cannot prove the user-entered known length or
                          ;; page selection was correct.
                          (setq data (entget ref))
                          (if (null data)
                            (progn
                              (vla-EndUndoMark doc)
                              (setq undoOpen nil)
                              (princ
                                "\nReference LINE is missing after SCALE. Check the drawing and use UNDO if geometry changed."
                              )
                            )
                            (progn
                              (setq after
                                (distance
                                  (cdr (assoc 10 data))
                                  (cdr (assoc 11 data))
                                )
                              )
                              (vla-EndUndoMark doc)
                              (setq undoOpen nil)

                              (setq relativeError
                                (/ (abs (- after known)) known)
                              )

                              (princ
                                (strcat
                                  "\nMeasured reference after SCALE: "
                                  (rtos after 2 6)
                                  "\nRelative difference: "
                                  (rtos (* relativeError 100.0) 2 4)
                                  " percent."
                                )
                              )

                              (if (<= relativeError tolerance)
                                (princ
                                  "\nScale factor applied; reference-length check passed."
                                )
                                (princ
                                  "\nReference-length check FAILED. Inspect the drawing and run UNDO once immediately if the scale is wrong."
                                )
                              )
                              (princ
                                "\nThis is not independent proof that the entered length or selected page was correct."
                              )
                              (princ
                                "\nSave, close, reopen, and check against another known drawing dimension before treating the page as verified."
                              )
                            )
                          )
                        )
                      )
                    )
                  )
                )
              )
            )
          )
        )
      )
    )
  )
  (princ)
)
