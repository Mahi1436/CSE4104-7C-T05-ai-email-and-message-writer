import { Link, NavLink } from 'react-router-dom';
import { LogOut, ShieldCheck } from 'lucide-react';
import Logo from '../ui/Logo';
import Avatar from '../ui/Avatar';
import { useAuth } from '../../context/AuthContext';
import { NAV_ITEMS } from './navItems';

const linkClass = ({ isActive }) =>
  `flex h-11 items-center gap-3 rounded-[10px] px-3.5 text-sm transition-colors ${
    isActive ? 'bg-primary-soft font-semibold text-primary-dark' : 'font-medium text-ink-2 hover:bg-page'
  }`;

export default function Sidebar({ onNavigate }) {
  const { user, isAdmin, logout } = useAuth();

  return (
    <div className="flex h-full flex-col bg-white px-4 py-6">
      <Link to="/dashboard" className="px-2" onClick={onNavigate} aria-label="Go to dashboard">
        <Logo />
      </Link>

      <nav className="mt-8 flex flex-col gap-1" aria-label="Main">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={linkClass} onClick={onNavigate}>
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
        {isAdmin && (
          <NavLink to="/admin" className={linkClass} onClick={onNavigate}>
            <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />
            Admin Panel
          </NavLink>
        )}
      </nav>

      <div className="mt-auto flex items-center gap-3 border-t border-line px-1 pt-4">
        <Avatar name={user?.fullName} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold">{user?.fullName}</p>
          <p className="truncate text-xs text-ink-muted">{user?.email}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted hover:bg-page hover:text-danger"
          aria-label="Log out"
          title="Log out"
        >
          <LogOut className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
