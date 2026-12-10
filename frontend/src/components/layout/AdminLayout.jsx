import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutGrid, LogOut, Menu, PenLine, Users, X } from 'lucide-react';
import Logo from '../ui/Logo';
import Avatar from '../ui/Avatar';
import { useAuth } from '../../context/AuthContext';

function AdminSidebar({ onNavigate }) {
  const { user, logout } = useAuth();
  const item = 'flex h-11 items-center gap-3 rounded-[10px] px-3.5 text-sm transition-colors';

  return (
    <div className="flex h-full flex-col bg-navy px-4 py-6">
      <Link to="/admin" className="px-2" onClick={onNavigate}>
        <Logo light subtitle="Admin panel" />
      </Link>
      <nav className="mt-8 flex flex-col gap-1" aria-label="Admin">
        <NavLink
          to="/admin"
          end
          onClick={onNavigate}
          className={({ isActive }) =>
            `${item} ${isActive ? 'bg-primary font-semibold text-white' : 'font-medium text-panel-link hover:bg-navy-line'}`
          }
        >
          <LayoutGrid className="h-[18px] w-[18px]" aria-hidden="true" />
          Dashboard
        </NavLink>
        <a href="#users" onClick={onNavigate} className={`${item} font-medium text-panel-link hover:bg-navy-line`}>
          <Users className="h-[18px] w-[18px]" aria-hidden="true" />
          Users
        </a>
        <Link to="/dashboard" onClick={onNavigate} className={`${item} font-medium text-panel-link hover:bg-navy-line`}>
          <PenLine className="h-[18px] w-[18px]" aria-hidden="true" />
          Open writing app
        </Link>
      </nav>
      <div className="mt-auto flex items-center gap-3 border-t border-navy-line px-1 pt-4">
        <Avatar name={user?.fullName || 'Admin'} dark />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold text-white">{user?.fullName || 'Admin'}</p>
          <p className="truncate text-xs text-panel-muted">Administrator</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-panel-muted hover:bg-navy-line hover:text-white"
          aria-label="Log out"
          title="Log out"
        >
          <LogOut className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default function AdminLayout() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 lg:block">
        <AdminSidebar />
      </aside>

      <header className="sticky top-0 z-20 flex h-14 items-center gap-3 bg-navy px-4 lg:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-navy-line"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
        <Logo light size={30} subtitle="Admin panel" />
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setMenuOpen(false)} aria-hidden="true" />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85%]" role="dialog" aria-modal="true" aria-label="Menu">
            <AdminSidebar onNavigate={() => setMenuOpen(false)} />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="absolute right-3 top-5 flex h-9 w-9 items-center justify-center rounded-lg text-white hover:bg-navy-line"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <main className="px-4 pb-12 pt-6 sm:px-8 sm:pt-8 lg:pl-[272px]">
        <div className="max-w-[1040px]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
