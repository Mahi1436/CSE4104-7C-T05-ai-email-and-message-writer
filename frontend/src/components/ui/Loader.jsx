import { Loader2 } from 'lucide-react';

export function Spinner({ className = 'h-4 w-4' }) {
  return <Loader2 className={`animate-spin ${className}`} aria-hidden="true" />;
}

export default function Loader({ text = 'Loading...', className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 py-16 text-ink-muted ${className}`} role="status">
      <Spinner className="h-7 w-7 text-primary" />
      <p className="text-sm">{text}</p>
    </div>
  );
}
