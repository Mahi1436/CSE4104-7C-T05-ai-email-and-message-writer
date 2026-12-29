import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthLayout from '../components/layout/AuthLayout';
import Button from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/axios';
import { validateLogin } from '../utils/validators';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    const found = validateLogin(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.fullName?.split(' ')[0] || 'there'}!`);
      const home = user.role === 'admin' ? '/admin' : '/dashboard';
      navigate(location.state?.from || home, { replace: true });
    } catch (error) {
      if (error.response?.status === 401) setFormError('Incorrect email or password.');
      else if (error.response?.status === 403)
        setFormError(getErrorMessage(error, 'Your account has been blocked. Please contact the admin.'));
      else setFormError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      heading="Say it clearly, in seconds."
      text="Type a quick idea in English, Bangla or Banglish and get a ready-to-send message."
      points={['Emails and short messages', 'Smart replies to messages you receive', 'Proofreading and one-click rewriting']}
    >
      <h2 className="text-[26px] font-bold">Welcome back</h2>
      <p className="mt-1 text-sm text-ink-muted">Log in to see your dashboard and drafts.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-4">
        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Input
          id="password"
          name="password"
          type="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          aside={
            <Link to="/forgot-password" className="text-[13px] font-semibold text-primary hover:underline">
              Forgot password?
            </Link>
          }
        />

        {formError && (
          <p className="rounded-[10px] bg-danger-soft px-3.5 py-2.5 text-sm text-danger" role="alert">
            {formError}
          </p>
        )}

        <Button type="submit" size="lg" full loading={loading} className="mt-2">
          {loading ? 'Logging in...' : 'Log in'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        New here?{' '}
        <Link to="/register" className="font-semibold text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
