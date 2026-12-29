import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

type Props = { open: boolean; onClose: () => void; labelledBy: string; closeLabel: string; header: ReactNode; children: ReactNode };

/** Accessible modal built on the native <dialog>: focus trap, Esc and backdrop close come for free. */
export function Sheet({ open, onClose, labelledBy, closeLabel, header, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
    } else if (!open && d.open) {
      if (typeof d.close === 'function') d.close();
      else d.removeAttribute('open');
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby={labelledBy}
      onClose={onClose}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      {open && (
        <div className="sheet-scroll">
          <div className="sheet-head">
            <div>{header}</div>
            <button type="button" className="icon-btn" onClick={onClose} aria-label={closeLabel} autoFocus>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="sheet-body">{children}</div>
        </div>
      )}
    </dialog>
  );
}
