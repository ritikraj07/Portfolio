import {lazy, Suspense} from 'react';
import {motion} from 'framer-motion';
import {ArrowDownRight, ArrowRight, Github, Linkedin, Youtube} from 'lucide-react';
import {PROFILE} from '@/src/data/portfolio';
import type {ThemeMode} from '@/src/hooks/useTheme';
import {HeroSceneFallback} from './three/HeroSceneFallback';

const LazyHeroScene = lazy(() => import('./three/HeroScene'));

interface HeroProps {
  theme: ThemeMode;
}

export function Hero({theme}: HeroProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <section
      id="top"
      className="hero-ambient relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left editorial column */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.48, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col lg:col-span-6"
          >
            <p className="text-sm font-medium text-[var(--accent)]">
              {PROFILE.heroIntro}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.5rem,4.6vw,4.15rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
              {PROFILE.heroHeading}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-[var(--text-secondary)] md:text-[17px]">
              {PROFILE.heroDescription}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[var(--accent-hover)] whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap shrink-0"
              >
                <span>Contact Me</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border-hairline)] pt-6 text-sm text-[var(--text-muted)]">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
                <span>YouTube</span>
              </a>
            </div>
          </motion.div>

          {/* Right interactive 3D sculpture viewport */}
          <motion.div
            initial={{opacity: 0, scale: 0.96}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.56, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="relative mx-auto h-[320px] w-full max-w-[540px] sm:h-[380px] lg:col-span-6 lg:h-[480px] lg:max-w-none"
          >
            <Suspense fallback={<HeroSceneFallback theme={theme} />}>
              <LazyHeroScene theme={theme} />
            </Suspense>
          </motion.div>
        </div>

        {/* Full-width verified proof strip below the split */}
        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--border-hairline)] pt-8 lg:grid-cols-4">
          {PROFILE.heroProofPoints.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="text-xs font-medium text-[var(--text-muted)]">
                {item.label}
              </span>
              <span className="font-display text-sm font-medium text-[var(--text-primary)] md:text-[15px]">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
