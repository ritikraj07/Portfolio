import {ArrowUp, Github, Linkedin, Youtube} from 'lucide-react';
import {PROFILE} from '@/src/data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--canvas)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-semibold text-[var(--text-primary)]">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {PROFILE.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-muted)]">
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ritik Raj on GitHub"
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              <Github className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ritik Raj on LinkedIn"
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Beer With Bugs on YouTube"
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              <Youtube className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </div>

          <span className="font-mono text-xs tabular-nums">
            © {year} {PROFILE.name}
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
