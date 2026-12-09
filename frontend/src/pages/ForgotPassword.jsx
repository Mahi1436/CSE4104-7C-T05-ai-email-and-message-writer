import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, Mail } from 'lucide-react';
import Logo from '../components/ui/Logo';
import Button from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { getErrorMessage } from '../api/axios';
import { requestPasswordReset } from '../api/authApi';
import { validateEmailOnly } from '../utils/validators';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const send = async (event) => {
    event?.preventDefault();
    setFormError('');
    const found = validateEmailOnly(email);
    setError(found);
    if (found) return;

    setLoading(true);
    try {
      await requestPasswordReset(email.trim().toLowerCase());
      setSent(true);
    } catch (err) {
      setFormError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center px-5 py-10">
      <Link to="/" aria-label="AI Message Writer home">
        <Logo size={40} />
      </Link>

      <div className="mt-12 w-full max-w-[440px] rounded-[20px] border border-line bg-white p-7 sm:p-9">
        {sent ? (
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success-soft">
              <Mail className="h-6 w-6 text-success" aria-hidden="true" />
            </div>
            <h1 className="mt-6 text-2xl font-bold">Check your email</h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              If an account exists for <span className="font-semibold text-ink">{email.trim()}</span>, we’ve sent a
              reset link. The link expires in 30 minutes.
            </p>
            {formError && (
              <p className="mt-4 rounded-[10px] bg-danger-soft px-3.5 py-2.5 text-sm text-danger" role="alert">
                {formError}
              </p>
            )}
            <Button variant="secondary" full className="mt-6" loading={loading} onClick={send}>
              Didn’t get it? Send again
            </Button>
          </div>
        ) : (
          <form onSubmit={send} noValidate>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft">
              <Lock className="h-6 w-6 text-primary" aria-hidden="true" />
            </div>
            <h1 className="mt-6 text-2xl font-bold">Forgot your password?</h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Enter the email you signed up with. We’ll send you a link to set a new password.
            </p>
            <div className="mt-6">
              <Input
                id="email"
                type="email"
                label="Email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError('');
                }}
                error={error}
              />
            </div>
            {formError && (
              <p className="mt-4 rounded-[10px] bg-danger-soft px-3.5 py-2.5 text-sm text-danger" role="alert">
                {formError}
              </p>
            )}
            <Button type="submit" size="lg" full loading={loading} className="mt-5">
              Send reset link
            </Button>
          </form>
        )}

        <Link
          to="/login"
          className="mx-auto mt-6 flex w-fit items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to log in
        </Link>
      </div>
    </div>
  );
}
