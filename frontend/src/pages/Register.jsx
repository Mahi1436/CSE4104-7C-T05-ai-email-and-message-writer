import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthLayout from '../components/layout/AuthLayout';
import Button from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage, getFieldErrors } from '../api/axios';
import { passwordStrength, validateRegister } from '../utils/validators';

const initialForm = { fullName: '', email: '', password: '', confirmPassword: '', terms: false };

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  const strength = passwordStrength(form.password);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    const found = validateRegister(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    try {
      const user = await register(form);
      toast.success(`Welcome, ${user.fullName?.split(' ')[0] || 'there'}! Your account is ready.`);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      const fieldErrors = getFieldErrors(error);
      if (error.response?.status === 409) fieldErrors.email = getErrorMessage(error);
      if (Object.keys(fieldErrors).length) setErrors(fieldErrors);
      else setFormError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      heading="Write better emails, starting today."
      text="Create a free account to save your drafts and pick up where you left off."
      points={['Save every draft to your history', 'Set your default tone and language', 'Use it on phone or computer']}
    >
      <h2 className="text-[26px] font-bold">Create your account</h2>
      <p className="mt-1 text-sm text-ink-muted">It takes less than a minute.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-4">
        <Input
          id="fullName"
          name="fullName"
          label="Full name"
          placeholder="Your full name"
          autoComplete="name"
          value={form.fullName}
          onChange={handleChange}
          error={errors.fullName}
        />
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
        <div>
          <Input
            id="password"
            name="password"
            type="password"
            label="Password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
          {form.password && !errors.password && (
            <div className="mt-2">
              <div className="grid grid-cols-4 gap-1" aria-hidden="true">
                {[1, 2, 3, 4].map((step) => (
                  <span
                    key={step}
                    className={`h-1 rounded-full ${step <= strength.score ? 'bg-primary' : 'bg-avatar'}`}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-xs text-ink-muted">{strength.label}</p>
            </div>
          )}
        </div>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          label="Confirm password"
          placeholder="Type the password again"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <div>
          <label className="flex items-start gap-2.5 text-[13px] text-ink-2">
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={handleChange}
              className="mt-0.5 h-[18px] w-[18px] rounded accent-primary"
            />
            <span>
              I agree to the <span className="font-semibold text-primary">Terms of Use</span>
            </span>
          </label>
          {errors.terms && (
            <p className="mt-1.5 text-xs text-danger" role="alert">
              {errors.terms}
            </p>
          )}
        </div>

        {formError && (
          <p className="rounded-[10px] bg-danger-soft px-3.5 py-2.5 text-sm text-danger" role="alert">
            {formError}
          </p>
        )}

        <Button type="submit" size="lg" full loading={loading} className="mt-2">
          {loading ? 'Creating account...' : 'Create account'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-primary hover:underline">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
