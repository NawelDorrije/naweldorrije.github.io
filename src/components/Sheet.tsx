import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

type Props = {
  open: boolean; onClose: () => void; labelledBy: string; closeLabel: string; header: ReactNode; children: ReactNode;
  /** Extra content pinned under the header (e.g. tabs); stays visible while the body scrolls. */
  toolbar?: ReactNode;
  className?: string;
};

/**
 * Accessible modal built on the native <dialog>: focus trap, Esc, backdrop click
 * and focus return come for free. The header (with the close button) stays
 * fixed; only the body scrolls.
 */
export function Sheet({ open, onClose, labelledBy, closeLabel, header, children, toolbar, className }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
      // Start on the title (not the first link): screen readers announce it and
      // the next Tab reaches the dialog's controls in order.
      const title = d.querySelector<HTMLElement>(`[id="${labelledBy}"]`);
      if (title) {
        title.tabIndex = -1;
        title.focus({ preventScroll: true });
      }
    } else if (!open && d.open) {
      if (typeof d.close === 'function') d.close();
      else d.removeAttribute('open');
    }
  }, [open, labelledBy]);

  // Keep the page behind still while the dialog is open (no layout shift from the scrollbar).
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.setProperty('--sbw', `${window.innerWidth - root.clientWidth}px`);
    root.classList.add('modal-open');
    return () => {
      root.classList.remove('modal-open');
      root.style.removeProperty('--sbw');
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={className ? `sheet ${className}` : 'sheet'}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      {open && (
        <div className="sheet-scroll">
          <div className="sheet-head">
            <div>{header}</div>
            <button type="button" className="icon-btn" onClick={onClose} aria-label={closeLabel}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          {toolbar}
          <div className="sheet-body">{children}</div>
        </div>
      )}
    </dialog>
  );
}
