export function initials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

export default function Avatar({ name, dark = false, size = 32 }) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
        dark ? 'bg-navy-line text-white' : 'bg-avatar text-ink-2'
      }`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {initials(name)}
    </div>
  );
}
