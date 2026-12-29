/**
 * ND monogram: the diagonal of the N continues into the stem of the D,
 * like a link between two nodes. The two dots are the "nodes".
 */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <rect width="48" height="48" rx="12" fill="var(--c-night)" />
      <path d="M12 34V14l12 20V14h3a10 10 0 0 1 0 20h-3" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="14" r="3.2" fill="#7f9ff6" />
      <circle cx="37" cy="24" r="3.2" fill="#7f9ff6" />
    </svg>
  );
}

/** Line-only version for use inside other graphics. */
export function LogoGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="8 8 34 32" aria-hidden="true">
      <path d="M12 34V14l12 20V14h3a10 10 0 0 1 0 20h-3" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="14" r="3" fill="var(--accent)" />
      <circle cx="37" cy="24" r="3" fill="var(--accent)" />
    </svg>
  );
}
