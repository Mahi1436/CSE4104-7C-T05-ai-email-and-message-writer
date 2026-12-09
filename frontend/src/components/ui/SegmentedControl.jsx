export default function SegmentedControl({ label, options, value, onChange, className = '' }) {
  return (
    <div className={className}>
      {label && <p className="mb-2 text-[13px] font-semibold text-ink-2">{label}</p>}
      <div role="group" aria-label={label} className="flex gap-1 rounded-xl bg-segment p-1">
        {options.map((option) => {
          const optionValue = typeof option === 'string' ? option : option.value;
          const optionLabel = typeof option === 'string' ? option : option.label;
          const selected = optionValue === value;
          return (
            <button
              key={optionValue}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(optionValue)}
              className={`h-9 flex-1 whitespace-nowrap rounded-[9px] px-3 text-[13px] transition-colors ${
                selected
                  ? 'border border-line bg-white font-semibold text-ink shadow-sm'
                  : 'font-medium text-ink-muted hover:text-ink'
              }`}
            >
              {optionLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
