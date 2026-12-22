import {type FormEvent, useState} from 'react';
import {motion} from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  Youtube,
} from 'lucide-react';
import {PROFILE} from '@/src/data/portfolio';

interface ContactProps {
  onNotify: (message: string) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

export function Contact({onNotify}: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mailtoPrepared, setMailtoPrepared] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyText(PROFILE.email);
    if (ok) {
      setCopiedEmail(true);
      onNotify(`Copied ${PROFILE.email} to clipboard.`);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } else {
      onNotify(`Email: ${PROFILE.email}`);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) {
      next.message = 'Please include a short message.';
    } else if (message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    return next;
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim()}`,
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    const href = buildMailtoUrl();
    setMailtoPrepared(true);
    onNotify('Opening your email client with the drafted message.');
    window.location.href = href;
  };

  const handleCopyDraft = async () => {
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const draft = `To: ${PROFILE.email}\nSubject: Portfolio Inquiry from ${name.trim()}\n\nFrom: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`;
    const ok = await copyText(draft);
    if (ok) {
      onNotify('Copied drafted message to clipboard.');
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[var(--border-hairline)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left direct contact column */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 'some'}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-sm font-medium text-[var(--accent)]">Contact</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
                Have an idea? Let's build something.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                Open to software engineering opportunities, freelance product
                builds, and technical collaborations. Reach out directly by
                email or connect on the platforms below.
              </p>

              {/* Direct email row + one-click copy */}
              <div className="mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Direct Email
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-w-0 items-center gap-2 font-mono text-sm text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-[var(--border-hairline)] pt-6">
              <p className="text-xs font-medium text-[var(--text-muted)]">
                Elsewhere
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                  <span>Beer With Bugs</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right validated mailto contact form */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 'some'}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 md:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({...prev, name: undefined}));
                      }
                    }}
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-2 h-11 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({...prev, email: undefined}));
                      }
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 h-11 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[var(--text-primary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({...prev, message: undefined}));
                    }
                  }}
                  placeholder="Tell me about the role, project, or idea you'd like to discuss."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-2 w-full resize-y rounded-lg border border-[var(--border-strong)] bg-[var(--canvas)] px-3.5 py-3 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.message}</p>
                )}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                No backend mail server is connected yet, so submitting opens
                your default email app pre-filled with this message (via{' '}
                <span className="font-mono">mailto:</span>). You can also copy
                the drafted message directly.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[var(--accent-hover)] whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Email App</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap shrink-0"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Draft</span>
                </button>
              </div>

              {mailtoPrepared && (
                <p
                  role="status"
                  className="mt-4 text-xs font-medium text-[var(--accent)]"
                >
                  Email draft opened for {PROFILE.email}. If your browser did
                  not launch a mail app, use Copy Draft above.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
