import {useCallback, useRef, useState} from 'react';
import {AnimatePresence, motion, MotionConfig} from 'framer-motion';
import {Check} from 'lucide-react';
import {NAV_LINKS} from '@/src/data/portfolio';
import {useTheme} from '@/src/hooks/useTheme';
import {useActiveSection} from '@/src/hooks/useActiveSection';
import {Navbar} from '@/src/components/Navbar';
import {Hero} from '@/src/components/Hero';
import {About} from '@/src/components/About';
import {Skills} from '@/src/components/Skills';
import {Projects} from '@/src/components/Projects';
import {Experience} from '@/src/components/Experience';
import {Achievements} from '@/src/components/Achievements';
import {Contact} from '@/src/components/Contact';
import {Footer} from '@/src/components/Footer';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function App() {
  const {theme, toggleTheme} = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);
  const [toast, setToast] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToast(null);
      timerRef.current = null;
    }, 2800);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--canvas)] text-[var(--text-primary)]">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
        />

        <main>
          <Hero theme={theme} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <Contact onNotify={notify} />
        </main>

        <Footer />

        {/* Accessible transient feedback toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: 10}}
              transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
              className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] shadow-xl"
            >
              <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
