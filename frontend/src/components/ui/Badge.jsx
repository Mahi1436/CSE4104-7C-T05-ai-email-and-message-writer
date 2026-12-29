const tones = {
  blue: 'bg-primary-soft text-primary-dark',
  neutral: 'bg-neutral text-ink-2',
  success: 'bg-success-soft text-success',
  danger: 'bg-danger-soft text-danger',
  warning: 'bg-warning-soft text-warning',
};

export default function Badge({ tone = 'blue', className = '', children }) {
  return (
    <span
      className={`inline-flex h-[22px] items-center whitespace-nowrap rounded-full px-2.5 text-xs font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
