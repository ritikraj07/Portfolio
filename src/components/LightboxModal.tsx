import {useEffect} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import type {ProjectItem} from '@/src/data/portfolio';

interface LightboxModalProps {
  project: ProjectItem | null;
  imageIndex: number;
  onClose: () => void;
  onSelectIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  project,
  imageIndex,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  const images = project?.screenshots ?? [];
  const total = images.length;
  const activeImage = images[imageIndex];

  useEffect(() => {
    if (!project || total === 0) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((imageIndex + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((imageIndex - 1 + total) % total);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, total, imageIndex, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {project && activeImage && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} screenshot viewer`}
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col bg-[#050508]/92 backdrop-blur-md"
        >
          {/* Top bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4 text-white"
          >
            <div className="min-w-0">
              <h3 className="truncate font-display text-base font-semibold md:text-lg">
                {project.title}
              </h3>
              <p className="truncate text-xs text-white/65 md:text-sm">
                {activeImage.caption}
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="font-mono text-xs tabular-nums text-white/70">
                {imageIndex + 1} / {total}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close screenshot viewer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Main image stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 md:px-16"
          >
            {total > 1 && (
              <button
                type="button"
                onClick={() => onSelectIndex((imageIndex - 1 + total) % total)}
                aria-label="Previous screenshot"
                className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white transition-colors hover:bg-white/15 md:left-6"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt}
                referrerPolicy="no-referrer"
                initial={{opacity: 0, scale: 0.985}}
                animate={{opacity: 1, scale: 1}}
                exit={{opacity: 0, scale: 0.985}}
                transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
                className="max-h-[70vh] w-auto max-w-full rounded-xl border border-white/10 object-contain shadow-2xl"
              />
            </AnimatePresence>

            {total > 1 && (
              <button
                type="button"
                onClick={() => onSelectIndex((imageIndex + 1) % total)}
                aria-label="Next screenshot"
                className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white transition-colors hover:bg-white/15 md:right-6"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Thumbnail selector strip */}
          {total > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-2.5 overflow-x-auto border-t border-white/10 px-6 py-4"
            >
              {images.map((img, idx) => {
                const isSelected = idx === imageIndex;
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => onSelectIndex(idx)}
                    aria-label={`View screenshot: ${img.shortLabel}`}
                    className={`flex shrink-0 items-center gap-2 rounded-lg border px-2 py-1.5 text-xs transition-all ${
                      isSelected
                        ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-white'
                        : 'border-white/10 bg-white/5 text-white/65 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt=""
                      aria-hidden="true"
                      className="h-8 w-8 rounded object-cover"
                    />
                    <span className="whitespace-nowrap">{img.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
