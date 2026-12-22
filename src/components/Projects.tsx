import {useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Maximize2,
  Server,
  Smartphone,
} from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '@/src/data/portfolio';
import {LightboxModal} from './LightboxModal';

function LinkPodArchitectureVisual() {
  return (
    <div className="flex h-full min-h-[290px] w-full flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-6 md:p-8">
      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-2 font-medium text-[var(--text-secondary)]">
          <Server className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span>Backend Repository Overview</span>
        </span>
        <span className="font-mono">LinkPod</span>
      </div>

      {/* Minimal conceptual client-server schematic — strictly structural, zero fabricated endpoints */}
      <svg
        viewBox="0 0 460 170"
        className="my-6 w-full"
        fill="none"
        role="img"
        aria-label="Conceptual client to server architecture diagram for LinkPod"
      >
        <defs>
          <linearGradient id="linkLine" x1="120" y1="85" x2="340" y2="85" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#3B82F6" />
          </linearGradient>
        </defs>

        {/* Connection lines */}
        <path
          d="M126 85 H174"
          stroke="url(#linkLine)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <path
          d="M286 85 H334"
          stroke="url(#linkLine)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Client box */}
        <rect
          x="16"
          y="46"
          width="110"
          height="78"
          rx="12"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <text
          x="71"
          y="80"
          textAnchor="middle"
          fill="var(--text-primary)"
          fontSize="12"
          fontWeight="600"
          fontFamily="Outfit, sans-serif"
        >
          LinkPod Client
        </text>
        <text
          x="71"
          y="100"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="10"
          fontFamily="DM Sans, sans-serif"
        >
          Public Repo
        </text>

        {/* Server box */}
        <rect
          x="175"
          y="36"
          width="110"
          height="98"
          rx="12"
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        <text
          x="230"
          y="78"
          textAnchor="middle"
          fill="var(--text-primary)"
          fontSize="12"
          fontWeight="600"
          fontFamily="Outfit, sans-serif"
        >
          LinkPod Server
        </text>
        <text
          x="230"
          y="98"
          textAnchor="middle"
          fill="var(--accent)"
          fontSize="10"
          fontFamily="DM Sans, sans-serif"
        >
          Companion Repo
        </text>
        <text
          x="230"
          y="114"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="9"
          fontFamily="DM Sans, sans-serif"
        >
          API &amp; Services
        </text>

        {/* Data layer box */}
        <rect
          x="334"
          y="46"
          width="110"
          height="78"
          rx="12"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <text
          x="389"
          y="80"
          textAnchor="middle"
          fill="var(--text-primary)"
          fontSize="12"
          fontWeight="600"
          fontFamily="Outfit, sans-serif"
        >
          Data Layer
        </text>
        <text
          x="389"
          y="100"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="10"
          fontFamily="DM Sans, sans-serif"
        >
          Verify on GitHub
        </text>
      </svg>

      <p className="text-xs leading-relaxed text-[var(--text-muted)]">
        No screenshot attached and README details are not publicly indexed.
        Inspect the repository directly for source code and setup instructions.
      </p>
    </div>
  );
}

interface ProjectShowcaseCardProps {
  project: ProjectItem;
  reversed: boolean;
  onOpenLightbox: (project: ProjectItem, index: number) => void;
}

function ProjectShowcaseCard({
  project,
  reversed,
  onOpenLightbox,
}: ProjectShowcaseCardProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [brokenSrcs, setBrokenSrcs] = useState<Record<string, boolean>>({});
  const currentShot = project.screenshots[activeIdx] ?? project.screenshots[0];
  const secondaryShot =
    project.screenshots.length > 1
      ? project.screenshots[(activeIdx + 1) % project.screenshots.length]
      : null;

  const markBroken = (src: string) => {
    setBrokenSrcs((prev) => ({...prev, [src]: true}));
  };

  return (
    <motion.article
      layout
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 'some'}}
      transition={{duration: 0.48, ease: [0.16, 1, 0.3, 1]}}
      className="grid items-stretch gap-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 transition-colors duration-200 hover:border-[var(--border-strong)] md:p-8 lg:grid-cols-12 lg:gap-10"
    >
      {/* Visual / Screenshot Showcase Column */}
      <div
        className={`flex flex-col justify-center gap-4 lg:col-span-6 ${
          reversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        {project.frameType === 'architecture' ? (
          <LinkPodArchitectureVisual />
        ) : project.frameType === 'phone' && currentShot ? (
          <div className="flex flex-col items-center justify-center rounded-2xl bg-[var(--surface-subtle)] p-6 md:p-8">
            <div className="relative flex items-center justify-center gap-5">
              {/* Primary interactive phone frame */}
              <button
                type="button"
                onClick={() => onOpenLightbox(project, activeIdx)}
                aria-label={`Enlarge ${project.title} screenshot: ${currentShot.caption}`}
                className="group relative w-[210px] overflow-hidden rounded-[28px] border-[5px] border-[#1f2029] bg-[#0a0a0f] shadow-xl transition-transform duration-200 hover:-translate-y-1 sm:w-[232px]"
              >
                <div className="relative aspect-[9/19.2] w-full overflow-hidden">
                  {!brokenSrcs[currentShot.src] ? (
                    <img
                      src={currentShot.src}
                      alt={currentShot.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => markBroken(currentShot.src)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-xs text-white/70">
                      <Smartphone className="h-7 w-7 opacity-60" />
                      <span>{currentShot.shortLabel}</span>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/65 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Expand screen</span>
                    </span>
                  </div>
                </div>
              </button>

              {/* Secondary offset phone peek for desktop editorial depth */}
              {secondaryShot && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((activeIdx + 1) % project.screenshots.length)
                  }
                  aria-label={`Switch to ${secondaryShot.shortLabel} screenshot`}
                  className="hidden w-[164px] translate-y-4 overflow-hidden rounded-[24px] border-[4px] border-[#1f2029]/85 bg-[#0a0a0f] opacity-80 shadow-lg transition-all duration-200 hover:translate-y-2 hover:opacity-100 sm:block"
                >
                  <div className="aspect-[9/19.2] w-full overflow-hidden">
                    {!brokenSrcs[secondaryShot.src] && (
                      <img
                        src={secondaryShot.src}
                        alt={secondaryShot.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => markBroken(secondaryShot.src)}
                        className="h-full w-full object-cover object-top"
                      />
                    )}
                  </div>
                </button>
              )}
            </div>
          </div>
        ) : currentShot ? (
          <div className="flex flex-col justify-center rounded-2xl bg-[var(--surface-subtle)] p-4 md:p-5">
            {/* Desktop browser window chrome */}
            <button
              type="button"
              onClick={() => onOpenLightbox(project, activeIdx)}
              aria-label={`Enlarge ${project.title} screenshot: ${currentShot.caption}`}
              className="group flex w-full flex-col overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[#0f1016] text-left shadow-xl transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between border-b border-white/10 bg-[#171822] px-3.5 py-2.5 text-[11px] text-white/60">
                <span className="truncate font-mono">
                  {project.id === 'omegly'
                    ? 'omegly.in'
                    : 'chrome://extensions · Media Downloader'}
                </span>
                <span className="inline-flex items-center gap-1 text-white/55 group-hover:text-white">
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  <span>Expand</span>
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0f]">
                {!brokenSrcs[currentShot.src] ? (
                  <img
                    src={currentShot.src}
                    alt={currentShot.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => markBroken(currentShot.src)}
                    className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.015] ${
                      project.id === 'video-downloader' && activeIdx === 1
                        ? 'object-contain bg-[#111521] p-2'
                        : 'object-cover object-top'
                    }`}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-white/60">
                    {project.title} preview
                  </div>
                )}
              </div>
            </button>
          </div>
        ) : null}

        {/* Interactive screen selector strip */}
        {project.screenshots.length > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex flex-wrap items-center gap-1.5">
              {project.screenshots.map((shot, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                      selected
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {shot.shortLabel}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
              {activeIdx + 1} / {project.screenshots.length}
            </span>
          </div>
        )}
      </div>

      {/* Editorial Copy & Links Column */}
      <div
        className={`flex flex-col justify-between gap-6 py-1 lg:col-span-6 ${
          reversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
            <span className="font-mono tabular-nums text-[var(--accent)]">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            {project.statusNote && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--text-secondary)]">
                  {project.statusNote}
                </span>
              </>
            )}
          </div>

          <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-3xl">
            {project.title}
          </h3>

          <p className="mt-3 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
            {project.description}
          </p>

          <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-5 border-t border-[var(--border-hairline)] pt-5">
          {/* Unboxed clean tech stack metadata */}
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            {project.techStack.join(' · ')}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {project.links.map((link) => {
              const isPrimary = link.type === 'live' || link.type === 'playstore';
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isPrimary
                      ? 'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]'
                      : 'border border-[var(--border-strong)] bg-transparent text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
                >
                  {link.type === 'github' ? (
                    <Github className="h-4 w-4" aria-hidden="true" />
                  ) : link.type === 'playstore' ? (
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [lightbox, setLightbox] = useState<{
    project: ProjectItem;
    index: number;
  } | null>(null);

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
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
            Featured Work
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
            Selected Projects.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.65] text-[var(--text-muted)]">
            Shipped mobile apps, real-time web systems, and browser tooling
            shown with real application captures. Click any screen to inspect it
            full-size.
          </p>
        </motion.div>

        {/* Functional category filter bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-9 flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1.5 w-fit"
        >
          {PROJECT_FILTERS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`relative rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 sm:text-sm ${
                  active
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projects-tab-bg"
                    transition={{type: 'spring', stiffness: 450, damping: 36}}
                    className="absolute inset-0 rounded-lg bg-[var(--surface)] shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Alternating editorial showcase cards */}
        <div className="mt-10 flex flex-col gap-8">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <ProjectShowcaseCard
                key={project.id}
                project={project}
                reversed={idx % 2 === 1}
                onOpenLightbox={(p, imageIndex) =>
                  setLightbox({project: p, index: imageIndex})
                }
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <LightboxModal
        project={lightbox?.project ?? null}
        imageIndex={lightbox?.index ?? 0}
        onClose={() => setLightbox(null)}
        onSelectIndex={(nextIndex) =>
          setLightbox((prev) => (prev ? {...prev, index: nextIndex} : null))
        }
      />
    </section>
  );
}
