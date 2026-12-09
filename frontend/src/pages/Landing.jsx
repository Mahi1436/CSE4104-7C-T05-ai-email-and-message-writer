import { Link } from 'react-router-dom';
import { Check, Languages, PenLine, Reply } from 'lucide-react';
import Logo from '../components/ui/Logo';
import Badge from '../components/ui/Badge';
import { useAuth } from '../context/AuthContext';

const features = [
  { icon: PenLine, title: 'Message Writer', text: 'Turn a short idea into a full email or message.' },
  { icon: Reply, title: 'Smart Reply', text: 'Paste a message and get 3 ready replies.' },
  { icon: Check, title: 'Proofread', text: 'Fix grammar and see exactly what changed.' },
  { icon: Languages, title: 'Bangla & Banglish', text: 'Write your idea in Bangla and get polished English.' },
];

const steps = [
  { title: 'Describe', text: 'Type a few words about what you want to say.' },
  { title: 'Choose', text: 'Pick type, purpose, tone and length.' },
  { title: 'Send', text: 'Copy the message or save it to your history.' },
];

const linkButton = 'inline-flex items-center justify-center rounded-[10px] font-semibold transition-colors';

export default function Landing() {
  const { isAuthenticated, isAdmin } = useAuth();
  const appLink = isAdmin ? '/admin' : '/dashboard';

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-line">
        <nav className="mx-auto flex h-[86px] max-w-[1152px] items-center justify-between px-5 sm:px-8" aria-label="Main">
          <Link to="/" aria-label="AI Message Writer home">
            <Logo />
          </Link>
          <div className="flex items-center gap-3 sm:gap-6">
            <a href="#features" className="hidden text-sm font-medium text-ink-2 hover:text-primary md:block">
              Features
            </a>
            <a href="#how-it-works" className="hidden text-sm font-medium text-ink-2 hover:text-primary md:block">
              How it works
            </a>
            {isAuthenticated ? (
              <Link to={appLink} className={`${linkButton} h-10 bg-primary px-4 text-sm text-white hover:bg-primary-dark`}>
                Open app
              </Link>
            ) : (
              <>
                <Link to="/login" className={`${linkButton} h-10 border border-line-input px-4 text-sm text-ink hover:bg-page`}>
                  Log in
                </Link>
                <Link
                  to="/register"
                  className={`${linkButton} hidden h-10 bg-primary px-4 text-sm text-white hover:bg-primary-dark sm:inline-flex`}
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>

      <main>
        <section className="bg-page">
          <div className="mx-auto grid max-w-[1152px] items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_516px] lg:py-20">
            <div>
              <Badge>Supports English, Bangla and Banglish</Badge>
              <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl sm:leading-[1.2]">
                Write clear emails and messages in seconds.
              </h1>
              <p className="mt-5 max-w-[520px] text-[17px] leading-relaxed text-ink-2">
                Type a quick idea, pick the purpose and tone, and get a ready-to-send email or message. Reply faster
                and fix your writing with one click.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={isAuthenticated ? appLink : '/register'}
                  className={`${linkButton} h-[52px] bg-primary px-6 text-[15px] text-white hover:bg-primary-dark`}
                >
                  {isAuthenticated ? 'Go to dashboard' : 'Get started – it’s free'}
                </Link>
                {!isAuthenticated && (
                  <Link
                    to="/login"
                    className={`${linkButton} h-[52px] border border-line-input bg-white px-6 text-[15px] text-ink hover:bg-page`}
                  >
                    Log in
                  </Link>
                )}
              </div>
              <p className="mt-6 text-[13px] text-ink-muted">No credit card needed • Works on phone and computer</p>
            </div>

            <div className="rounded-2xl border border-line bg-white p-6 sm:p-7" aria-label="Example of the message writer">
              <p className="text-[13px] font-semibold text-ink-2">What do you want to say?</p>
              <div className="mt-3 rounded-[10px] border border-line-input p-3.5 text-sm leading-relaxed">
                Ask my teacher for a 3-day extension because I was sick.
              </div>
              <div className="mt-4 flex flex-wrap gap-2" aria-hidden="true">
                <span className="rounded-full bg-primary px-3.5 py-1.5 text-[13px] font-semibold text-white">Email</span>
                <span className="rounded-full border border-line-input px-3.5 py-1.5 text-[13px]">Request</span>
                <span className="rounded-full border border-line-input px-3.5 py-1.5 text-[13px]">Formal</span>
              </div>
              <hr className="my-5 border-line" />
              <p className="text-[13px] font-semibold">Subject: Request for Assignment Deadline Extension</p>
              <p className="mt-3 text-[13px] leading-relaxed text-ink-2">
                Dear Sir,
                <br />I hope you are well. I am writing to request a short extension for my assignment, as I was unwell
                last week…
              </p>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-[1152px] scroll-mt-6 px-5 py-16 sm:px-8 sm:py-20">
          <h2 className="text-center text-3xl font-bold">Everything you need to write better</h2>
          <p className="mt-2 text-center text-[15px] text-ink-muted">Four simple tools in one place</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-line p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-[17px] font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-[1152px] scroll-mt-6 px-5 pb-20 sm:px-8">
          <h2 className="text-center text-3xl font-bold">How it works</h2>
          <ol className="mt-10 grid gap-10 sm:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="text-center">
                <span className="mx-auto flex h-[52px] w-[52px] items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-[17px] font-bold">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-[240px] text-sm leading-relaxed text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="bg-navy">
        <div className="mx-auto flex max-w-[1152px] flex-col justify-between gap-4 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
          <div>
            <Logo light />
            <p className="mt-3 text-[13px] text-panel-muted">CSE 4104 Project • Team CSE4104-7C-T05</p>
          </div>
          <p className="text-[13px] text-panel-muted">© 2026 AI Message Writer</p>
        </div>
      </footer>
    </div>
  );
}
