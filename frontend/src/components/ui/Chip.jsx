const optionValue = (option) => (typeof option === 'string' ? option : option.value);
const optionLabel = (option) => (typeof option === 'string' ? option : option.label);

export function Chip({ selected = false, className = '', children, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`h-[34px] rounded-full px-3.5 text-[13px] transition-colors ${
        selected
          ? 'bg-primary font-semibold text-white'
          : 'border border-line-input bg-white font-medium text-ink hover:border-primary hover:text-primary'
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function ChipGroup({ label, options, value, onChange, disabled = false }) {
  return (
    <div>
      {label && <p className="mb-2 text-[13px] font-semibold text-ink-2">{label}</p>}
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Chip
            key={optionValue(option)}
            selected={optionValue(option) === value}
            disabled={disabled}
            onClick={() => onChange(optionValue(option))}
          >
            {optionLabel(option)}
          </Chip>
        ))}
      </div>
    </div>
  );
}
