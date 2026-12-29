import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { site } from '../config/site';
import { heroTech } from '../content/profile';
import { tech } from '../content/tech';
import { TechLogo } from './TechLogo';
import { track } from '../lib/analytics';

// Node positions around the portrait, as % of the stage (left, top).
const spots: [number, number][] = [
  [3, 6], [86, 12], [-1, 34], [90, 40], [4, 62], [87, 68], [10, 86], [80, 90],
];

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
      const L = panel.left - r.left, R = panel.right - r.left, T = panel.top - r.top;
      const paths = [...el.querySelectorAll<HTMLElement>('.node')].map((n, i) => {
        const b = n.getBoundingClientRect();
        const cx = b.left - r.left + b.width / 2, cy = b.top - r.top + b.height / 2;
        const left = cx < (L + R) / 2;
        const sx = left ? b.right - r.left : b.left - r.left;
        const ex = cy < T + 24 ? Math.min(Math.max(cx, L + 40), R - 40) : left ? L : R;
        const ey = cy < T + 24 ? T : Math.max(cy, T + 30);
        const mx = (sx + ex) / 2;
        const d = `M${sx.toFixed(1)} ${cy.toFixed(1)} C ${mx.toFixed(1)} ${cy.toFixed(1)}, ${mx.toFixed(1)} ${ey.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`;
        return `<path class="wire" d="${d}"/><path class="pulse" style="animation-delay:${(i * 0.6).toFixed(1)}s" d="${d}"/><circle class="port" cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="4"/>`;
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
          <div className="panel">
            <img
              src="/images/nawel-dorrije-640.webp"
              srcSet="/images/nawel-dorrije-420.webp 420w, /images/nawel-dorrije-640.webp 640w, /images/nawel-dorrije-1040.webp 1040w"
              sizes="(max-width: 860px) 64vw, 520px"
              width={1040}
              height={1387}
              alt={t('photoAlt')}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <svg ref={svg} className="links" aria-hidden="true" />
          <ul className="sr-only">
            {heroTech.map((id) => <li key={id}>{tech[id].label}</li>)}
          </ul>
          {heroTech.map((id, i) => {
            const [x, y] = spots[i % spots.length]!;
            return (
              <span key={id} className="node" style={{ left: `clamp(0px, ${x}%, calc(100% - 58px))`, top: `${y}%`, animationDelay: `${-i * 0.9}s` }} aria-hidden="true" title={tech[id].label}>
                <TechLogo id={id} />
                <b>{tech[id].label}</b>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
