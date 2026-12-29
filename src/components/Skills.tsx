import { useState } from 'react';
import { useI18n } from '../i18n/useI18n';
import { skillDomains, techNotes } from '../content/skills';
import { tech } from '../content/tech';
import { usageOf } from '../lib/usage';
import { TechLogo } from './TechLogo';
import { LogoGlyph } from './Logo';

const R = 40; // orbit radius, % of the orbit box

export function Skills({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  const { t, pick } = useI18n();
  const [activeId, setActiveId] = useState(skillDomains[0]!.id);
  const active = skillDomains.find((d) => d.id === activeId) ?? skillDomains[0]!;
  const n = skillDomains.length;
  const angle = (i: number) => (i / n) * Math.PI * 2 - Math.PI / 2;

  return (
    <section id="skills" className="section section--soft" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker"><span className="kicker-n">02</span>{t('kickerSkills')}</span>
          <h2 id="skills-title">{t('skillsTitle')}</h2>
          <p>{t('skillsIntro')}</p>
        </div>

        <div className="eco">
          <div className="orbit" role="group" aria-label={t('skillsDomains')}>
            <svg className="rings" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r={R} />
              <circle className="dash" cx="50" cy="50" r={R - 13} />
              <circle className="dash" cx="50" cy="50" r={R + 8} />
              {skillDomains.map((d, i) => (
                <line
                  key={d.id}
                  className={d.id === activeId ? 'on' : undefined}
                  x1="50" y1="50"
                  x2={50 + R * Math.cos(angle(i))}
                  y2={50 + R * Math.sin(angle(i))}
                />
              ))}
            </svg>
            <div className="core"><LogoGlyph /></div>
            {skillDomains.map((d, i) => (
              <button
                key={d.id}
                type="button"
                className="orbit-btn"
                aria-pressed={d.id === activeId}
                aria-controls="skill-panel"
                style={{ left: `${50 + R * Math.cos(angle(i))}%`, top: `${50 + R * Math.sin(angle(i))}%` }}
                onClick={() => setActiveId(d.id)}
              >
                {pick(d.label)}
              </button>
            ))}
          </div>

          <div id="skill-panel" className="eco-panel" aria-live="polite">
            <h3>{pick(active.label)}</h3>
            <ul className="tech-list">
              {active.tech.map((id) => {
                const uses = usageOf(id);
                const note = techNotes[id];
                return (
                  <li key={id} className="tech-row">
                    <span className="tile"><TechLogo id={id} size={22} /></span>
                    <div>
                      <div className="tech-name">{tech[id].label}</div>
                      {note && <div className="tech-note">{pick(note)}</div>}
                      {uses.length > 0 && (
                        <div className="chips">
                          <span>{t('usedIn')}</span>
                          {uses.map((u) =>
                            u.kind === 'project' && u.projectId ? (
                              <button key={u.id} type="button" className="chip" onClick={() => onOpenProject(u.projectId!)}>
                                {pick(u.label)}
                              </button>
                            ) : (
                              <a key={u.id} className="chip" href={`#exp-${u.id}`}>{pick(u.label)}</a>
                            ),
                          )}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
