import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { site } from '../config/site';
import { heroTech } from '../content/profile';
import { tech } from '../content/tech';
import { TechLogo } from './TechLogo';
import { track } from '../lib/analytics';

// Technologies alternate between the left and right rails around the portrait.
const leftTech = heroTech.filter((_, i) => i % 2 === 0);
const rightTech = heroTech.filter((_, i) => i % 2 === 1);

export function Hero() {
  const { t } = useI18n();
  const stage = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [live, setLive] = useState(false);

  // Start the ambient animations only after the page has loaded.
  useEffect(() => {
    let timer = 0;
    const start = () => { timer = window.setTimeout(() => setLive(true), 1200); };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => { window.clearTimeout(timer); window.removeEventListener('load', start); };
  }, []);

  // Draw thin connections from each technology node to the edge of the portrait panel.
  useEffect(() => {
    const el = stage.current;
    const s = svg.current;
    if (!el || !s || typeof ResizeObserver === 'undefined') return;
    const draw = () => {
      const r = el.getBoundingClientRect();
      const panel = el.querySelector('.panel')?.getBoundingClientRect();
      if (!panel || r.width === 0) return;
      const L = panel.left - r.left, R = panel.right - r.left;
      const paths = [...el.querySelectorAll<HTMLElement>('.node')].map((n, i) => {
        const b = n.getBoundingClientRect();
        const left = n.closest('.rail--left') !== null;
        const y = (b.top - r.top + b.height / 2).toFixed(1);
        const sx = (left ? b.right - r.left : b.left - r.left).toFixed(1);
        const ex = (left ? L : R).toFixed(1);
        const d = `M${sx} ${y} H ${ex}`;
        return `<path class="wire" d="${d}"/><path class="pulse" style="animation-delay:${(i * 0.6).toFixed(1)}s" d="${d}"/><circle class="port" cx="${ex}" cy="${y}" r="3.5"/>`;
      });
      s.innerHTML = paths.join('');
    };
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section id="home" className={live ? 'hero is-live' : 'hero'} aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-text">
          <span className="status rise">
            <i aria-hidden="true" />
            {t('heroStatus')}
          </span>
          <h1 id="hero-title" className="rise rise-2">
            <span>Nawel</span>
            <span>Dorrije</span>
          </h1>
          <p className="hero-role rise rise-3">{t('heroRole')}</p>
          <p className="hero-tagline rise rise-3">{t('heroTagline')}</p>
          <p className="hero-intro rise rise-4">{t('heroIntro')}</p>
          <div className="cta rise rise-4">
            <a className="btn btn--primary" href="#projects">
              {t('ctaProjects')} <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="btn" href={site.cv} download onClick={() => track('cv-download')}>
              <Download size={18} aria-hidden="true" /> {t('ctaCv')}
            </a>
            <a className="btn" href="#contact">
              <Mail size={18} aria-hidden="true" /> {t('ctaContact')}
            </a>
          </div>
          <div className="socials rise rise-5">
            <a className="icon-btn" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" onClick={() => track('click-github')}>
              <Github size={19} aria-hidden="true" />
            </a>
            <a className="icon-btn" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" onClick={() => track('click-linkedin')}>
              <Linkedin size={19} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="stage" ref={stage}>
          <ul className="sr-only">
            {heroTech.map((id) => <li key={id}>{tech[id].label}</li>)}
          </ul>
          <Rail ids={leftTech} side="left" />
          <div className="panel">
            <img
              src="/images/nawel-dorrije-640.webp"
              srcSet="/images/nawel-dorrije-420.webp 420w, /images/nawel-dorrije-640.webp 640w, /images/nawel-dorrije-1040.webp 1040w"
              sizes="(max-width: 860px) 60vw, 460px"
              width={1040}
              height={1387}
              alt={t('photoAlt')}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <Rail ids={rightTech} side="right" />
          <svg ref={svg} className="links" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function Rail({ ids, side }: { ids: typeof heroTech; side: 'left' | 'right' }) {
  return (
    <div className={`rail rail--${side}`} aria-hidden="true">
      {ids.map((id, i) => (
        <span key={id} className="node-item" title={tech[id].label}>
          <span className="node" style={{ animationDelay: `${-(i * 1.7 + (side === 'right' ? 0.85 : 0))}s` }}>
            <TechLogo id={id} />
          </span>
          <b>{tech[id].label}</b>
        </span>
      ))}
    </div>
  );
}
