import {useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {SKILL_CATEGORIES} from '@/src/data/portfolio';

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-[var(--border-hairline)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 'some'}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="text-sm font-medium text-[var(--accent)]">
              Technical Skills
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
              Tools I Build With.
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-[var(--text-muted)]">
              Core technologies and engineering foundations used across shipped
              mobile apps, full-stack services, and browser extensions.
            </p>
          </div>
        </motion.div>

        {/* Interactive segmented category filter */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-9 flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1.5 w-fit"
        >
          {[
            {id: 'all', label: 'All'},
            ...SKILL_CATEGORIES.map((c) => ({id: c.id, label: c.label})),
          ].map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(tab.id)}
                className={`relative rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 sm:text-sm ${
                  active
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-tab-bg"
                    transition={{type: 'spring', stiffness: 450, damping: 36}}
                    className="absolute inset-0 rounded-lg bg-[var(--surface)] shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Clean editorial skills grid — zero percentage bars, zero nested card clutter */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.article
                key={category.id}
                layout
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, scale: 0.98}}
                transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
                className="flex flex-col rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 transition-colors duration-200 hover:border-[var(--border-strong)]"
              >
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {category.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {category.focus}
                </p>

                <ul className="mt-5 flex flex-wrap gap-x-2.5 gap-y-2 border-t border-[var(--border-hairline)] pt-5 text-sm text-[var(--text-secondary)]">
                  {category.skills.map((skill, idx) => (
                    <li key={skill} className="inline-flex items-center gap-2.5">
                      <span className="font-medium text-[var(--text-primary)]">
                        {skill}
                      </span>
                      {idx < category.skills.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="text-[var(--text-muted)]/60"
                        >
                          ·
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
