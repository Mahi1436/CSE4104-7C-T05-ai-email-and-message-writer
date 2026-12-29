import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

export function Field({ label, htmlFor, error, hint, aside, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      {(label || aside) && (
        <div className="flex items-baseline justify-between gap-3">
          {label && (
            <label htmlFor={htmlFor} className="text-[13px] font-semibold text-ink-2">
              {label}
            </label>
          )}
          {aside}
        </div>
      )}
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-xs text-danger" role="alert">
          {error}
        </p>
      ) : hint ? (
        <div className="text-xs text-ink-muted">{hint}</div>
      ) : null}
    </div>
  );
}

const base =
  'w-full rounded-[10px] border bg-white text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 disabled:bg-page disabled:text-ink-muted';

const borderFor = (error) => (error ? 'border-danger' : 'border-line-input');

export const Input = forwardRef(function Input({ label, id, error, hint, aside, className = '', ...props }, ref) {
  return (
    <Field label={label} htmlFor={id} error={error} hint={hint} aside={aside}>
      <input
        ref={ref}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${base} h-11 px-3.5 ${borderFor(error)} ${className}`}
        {...props}
      />
    </Field>
  );
});

export const Textarea = forwardRef(function Textarea(
  { label, id, error, hint, aside, rows = 5, className = '', ...props },
  ref,
) {
  return (
    <Field label={label} htmlFor={id} error={error} hint={hint} aside={aside}>
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${base} resize-y rounded-xl px-3.5 py-3 leading-relaxed ${borderFor(error)} ${className}`}
        {...props}
      />
    </Field>
  );
});

export function Select({ label, id, error, hint, options, className = '', ...props }) {
  return (
    <Field label={label} htmlFor={id} error={error} hint={hint}>
      <div className="relative">
        <select
          id={id}
          className={`${base} h-11 appearance-none pl-3.5 pr-10 ${borderFor(error)} ${className}`}
          {...props}
        >
          {options.map((option) => {
            const value = typeof option === 'string' ? option : option.value;
            const text = typeof option === 'string' ? option : option.label;
            return (
              <option key={value} value={value}>
                {text}
              </option>
            );
          })}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
      </div>
    </Field>
  );
}
