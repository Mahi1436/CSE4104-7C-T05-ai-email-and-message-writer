import { Mail } from 'lucide-react';

export default function Logo({ light = false, size = 36, subtitle }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className="flex shrink-0 items-center justify-center rounded-[10px] bg-primary"
        style={{ width: size, height: size }}
      >
        <Mail className="text-white" style={{ width: size * 0.55, height: size * 0.55 }} aria-hidden="true" />
      </div>
      <div className="leading-tight">
        <p className={`text-base font-bold ${light ? 'text-white' : 'text-ink'}`}>AI Message Writer</p>
        {subtitle && <p className="text-xs text-panel-muted">{subtitle}</p>}
      </div>
    </div>
  );
}
