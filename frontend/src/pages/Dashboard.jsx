import { LogOut } from 'lucide-react';
import Logo from '../components/ui/Logo';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

// Temporary page to test the login flow. The full dashboard is added in the next step.
export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <Logo size={40} />
      <div className="mt-10 w-full max-w-md rounded-2xl border border-line bg-white p-8">
        <h1 className="text-2xl font-bold">Welcome, {user?.fullName}</h1>
        <p className="mt-2 text-sm text-ink-muted">You are logged in as {user?.email}.</p>
        <p className="mt-1 text-sm text-ink-muted">The dashboard pages are being built.</p>
        <Button variant="secondary" className="mt-6" onClick={logout}>
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Log out
        </Button>
      </div>
    </div>
  );
}
