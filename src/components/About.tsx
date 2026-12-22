import {useState} from 'react';
import {motion} from 'framer-motion';
import {User} from 'lucide-react';
import {PROFILE} from '@/src/data/portfolio';

export function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-[var(--border-hairline)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait column with subtle toned color harmonization */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 'some'}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-2">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[var(--surface-subtle)]">
                {!imgError ? (
                  <>
                    <img
                      src={PROFILE.portrait}
                      alt={PROFILE.portraitAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top grayscale-[62%] contrast-[1.06] brightness-[0.94] transition-transform duration-500 ease-out hover:scale-[1.02] hover:grayscale-[28%]"
                    />
                    {/* Subtle indigo-violet wash harmonizing the green studio backdrop */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 mix-blend-color opacity-55 dark:opacity-65"
                      style={{
                        background:
                          'linear-gradient(155deg, rgba(79,70,229,0.72) 0%, rgba(15,23,42,0.85) 60%, rgba(139,92,246,0.58) 100%)',
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090d]/70 via-transparent to-transparent"
                    />
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-[var(--text-muted)]">
                    <User className="h-12 w-12 opacity-60" aria-hidden="true" />
                    <span className="text-sm font-medium">{PROFILE.name}</span>
                  </div>
                )}

                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between text-xs text-white/90">
                  <span className="font-medium">{PROFILE.name}</span>
                  <span className="text-white/75">{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial copy column */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 'some'}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium text-[var(--accent)]">About Me</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
              Beyond the Code.
            </h2>

            <div className="mt-6 space-y-5 text-[15px] leading-[1.75] text-[var(--text-secondary)] md:text-base">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[65ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-7 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Current Degree
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[var(--text-primary)]">
                  MCA, University of Delhi
                </p>
                <p className="mt-0.5 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  2025 – 2027 (Expected)
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Undergraduate
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[var(--text-primary)]">
                  BCA, Purnea University
                </p>
                <p className="mt-0.5 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  2021 – 2024
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Based In
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[var(--text-primary)]">
                  {PROFILE.location}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  Open to software engineering roles
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
