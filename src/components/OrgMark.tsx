/** Organisation badge: the official logo when its use is authorised, elegant initials otherwise. */
export function OrgMark({ mark, logo, name, size = 'md' }: { mark: string; logo?: string; name: string; size?: 'md' | 'sm' }) {
  return (
    <span className={`org-mark org-mark--${size}`} aria-hidden="true" title={name}>
      {logo ? <img src={logo} alt="" width={44} height={44} loading="lazy" decoding="async" /> : <span>{mark}</span>}
    </span>
  );
}
