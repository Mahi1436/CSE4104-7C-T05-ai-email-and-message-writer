import { Link } from 'react-router-dom';
import Logo from '../ui/Logo';

// Split layout used by the Login and Registration pages.
export default function AuthLayout({ heading, text, points = [], children }) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-[44%] max-w-[560px] flex-col justify-between bg-navy p-14 text-white lg:flex">
        <Link to="/" aria-label="AI Message Writer home">
          <Logo light size={40} />
        </Link>
        <div className="max-w-[440px]">
          <h1 className="text-[40px] font-bold leading-[1.2]">{heading}</h1>
          <p className="mt-4 text-base leading-relaxed text-panel-text">{text}</p>
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-sm text-panel-light">
                <span className="h-2 w-2 rounded-full bg-panel-dot" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-panel-muted">CSE 4104 • Team CSE4104-7C-T05</p>
      </aside>

      <main className="flex flex-1 items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-[400px]">
          <Link to="/" className="mb-10 inline-block lg:hidden" aria-label="AI Message Writer home">
            <Logo />
          </Link>
          {children}
        </div>
      </main>
    </div>
  );
}
