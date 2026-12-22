import {motion} from 'framer-motion';
import {ArrowUpRight} from 'lucide-react';
import {ACHIEVEMENTS, EDUCATION} from '@/src/data/portfolio';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-20 border-t border-[var(--border-hairline)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 'some'}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
        >
          <p className="text-sm font-medium text-[var(--accent)]">
            Achievements &amp; Education
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
            Problem Solving &amp; Recognition.
          </h2>
        </motion.div>

        {/* 3-column verified achievements row */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 'some'}}
              transition={{
                duration: 0.44,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 transition-colors duration-200 hover:border-[var(--border-strong)]"
            >
              <div>
                <p className="font-mono text-3xl font-medium tracking-tight tabular-nums text-[var(--accent)]">
                  {item.metric}
                </p>
                <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                  {item.organization}
                </p>
                <p className="mt-3 text-sm leading-[1.65] text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>

              {item.link && (
                <a
                  href={item.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 border-t border-[var(--border-hairline)] pt-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                >
                  <span>{item.link.label}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </motion.article>
          ))}
        </div>

        {/* Clean education strip */}
        <div className="mt-12 grid gap-6 border-t border-[var(--border-hairline)] pt-10 md:grid-cols-2">
          {EDUCATION.map((edu) => (
            <div key={edu.degree} className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)] md:text-lg">
                  {edu.degree}
                </h3>
                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  {edu.period}
                </span>
              </div>
              <p className="text-sm font-medium text-[var(--accent)]">
                {edu.institution}
              </p>
              {edu.detail && (
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                  {edu.detail}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
