import {motion} from 'framer-motion';
import {EXPERIENCE} from '@/src/data/portfolio';

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-[var(--border-hairline)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 'some'}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
        >
          <p className="text-sm font-medium text-[var(--accent)]">Experience</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
            Where I've Built.
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-[var(--text-muted)]">
            Verified freelance engineering engagements and internship work
            shipping mobile and full-stack software.
          </p>
        </motion.div>

        <div className="mt-12 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 'some'}}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="grid gap-6 py-10 md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs tabular-nums text-[var(--accent)]">
                  {item.period}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                  {item.company}
                </p>
              </div>

              <div className="md:col-span-8">
                <p className="text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                  {item.summary}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-[var(--text-muted)]">
                  {item.technologies.join(' · ')}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
