import { Link } from 'react-router-dom';
import Logo from '../components/ui/Logo';
import { useAuth } from '../context/AuthContext';

export default function NotFound() {
  const { isAuthenticated, isAdmin } = useAuth();
  const home = isAuthenticated ? (isAdmin ? '/admin' : '/dashboard') : '/';

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <Logo size={40} />
      <p className="mt-12 text-6xl font-extrabold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-ink-muted">The page you are looking for does not exist or has been moved.</p>
      <Link
        to={home}
        className="mt-8 inline-flex h-11 items-center rounded-[10px] bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-dark"
      >
        {isAuthenticated ? 'Back to dashboard' : 'Go to home page'}
      </Link>
    </div>
  );
}
