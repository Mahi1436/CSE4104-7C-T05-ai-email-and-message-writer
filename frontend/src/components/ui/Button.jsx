import { forwardRef } from 'react';
import { Spinner } from './Loader';

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-dark disabled:bg-primary/60',
  secondary: 'border border-line-input bg-white text-ink hover:bg-page disabled:text-ink-muted',
  danger: 'border border-danger-line bg-white text-danger hover:bg-danger-soft disabled:opacity-60',
  dangerSolid: 'bg-danger text-white hover:bg-danger/90 disabled:opacity-60',
  ghost: 'text-primary hover:bg-primary-soft',
};

const sizes = {
  sm: 'h-9 px-3.5 text-[13px]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[15px]',
};

const Button = forwardRef(function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  full = false,
  type = 'button',
  className = '',
  disabled,
  children,
  ...props
}, ref) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-[10px] font-semibold transition-colors disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${full ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
});

export default Button;
