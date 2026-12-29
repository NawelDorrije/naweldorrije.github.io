import { useCallback, useEffect, useState } from 'react';
import { useI18n } from './i18n/useI18n';
import { useTheme } from './lib/theme';
import { projects } from './content/projects';
import { track } from './lib/analytics';
import { installAnchorScroll } from './lib/anchorScroll';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ProjectDialog } from './components/ProjectDialog';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const CASE_PREFIX = '#case-';

function caseFromHash(): string | null {
  const h = window.location.hash;
  if (!h.startsWith(CASE_PREFIX)) return null;
  const id = h.slice(CASE_PREFIX.length);
  return projects.some((p) => p.id === id) ? id : null;
}

export default function App() {
  const { t } = useI18n();
  const { theme, toggle } = useTheme();
  const [openId, setOpenId] = useState<string | null>(() => caseFromHash());

  // Section links land exactly under the header despite lazily rendered sections.
  useEffect(() => installAnchorScroll(), []);

  // Case studies are deep-linkable: #case-<id>
  useEffect(() => {
    const onHash = () => setOpenId(caseFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const openProject = useCallback((id: string) => {
    setOpenId(id);
    history.replaceState(null, '', `${CASE_PREFIX}${id}`);
    track(`project-open-${id}`);
  }, []);

  const closeProject = useCallback(() => {
    setOpenId(null);
    if (window.location.hash.startsWith(CASE_PREFIX)) history.replaceState(null, '', '#projects');
  }, []);

  return (
    <>
      <a className="skip" href="#main">{t('skip')}</a>
      <Header theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <About />
        <Skills onOpenProject={openProject} />
        <Projects onOpenProject={openProject} />
        <Experience onOpenProject={openProject} />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ProjectDialog id={openId} onClose={closeProject} />
    </>
  );
}
