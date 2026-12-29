import { useId, type ReactNode } from 'react';
import type { Lang } from '../../i18n/types';

// Simplified, illustrative architecture diagrams.
// Generic names only — never real IP addresses, hostnames or internal VM names.

type P = { lang: Lang };

function Frame({ children, w = 680, h = 300, label }: { children: ReactNode; w?: number; h?: number; label: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className="dg" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>
      <defs>
        <marker id={`a${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" className="arrow" />
        </marker>
        <marker id={`b${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" className="arrow-acc" />
        </marker>
      </defs>
      <g style={{ ['--ma' as string]: `url(#a${id})`, ['--mb' as string]: `url(#b${id})` }}>{children}</g>
    </svg>
  );
}

/** Line with an arrow head. `acc` = accent colour. */
function Arrow({ d, acc, dash }: { d: string; acc?: boolean; dash?: boolean }) {
  return <path d={d} className={acc ? 'ln-acc' : dash ? 'ln-dash' : 'ln'} style={{ markerEnd: acc ? 'var(--mb)' : 'var(--ma)' }} />;
}

function Box({ x, y, w, h, title, sub, acc, r = 10 }: { x: number; y: number; w: number; h: number; title: string; sub?: string; acc?: boolean; r?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} className={acc ? 'box-acc' : 'box'} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 4.5)} textAnchor="middle" className="t-b">{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" className="t-sm">{sub}</text>}
    </g>
  );
}

const tx = (lang: Lang, en: string, fr: string) => (lang === 'fr' ? fr : en);

export function RifDiagram({ lang }: P) {
  return (
    <Frame label={tx(lang, 'Bastion high-availability architecture on a private OpenStack cloud', 'Architecture haute disponibilité du bastion sur un cloud privé OpenStack')} h={330}>
      <Box x={14} y={130} w={104} h={56} title={tx(lang, 'Administrator', 'Administrateur')} sub="SSH" />
      <Arrow d="M118 158 H160" />
      <Box x={162} y={130} w={110} h={56} title={tx(lang, 'Public entry', 'Entrée publique')} sub={tx(lang, 'one public IP', 'une seule IP publique')} acc />
      <Arrow d="M272 158 H306" acc />
      {/* HA pair */}
      <rect x={308} y={40} width={176} height={240} rx={14} className="zone-acc" />
      <text x={396} y={62} textAnchor="middle" className="t-mono">Keepalived · VRRP</text>
      <Box x={326} y={78} w={140} h={54} title={tx(lang, 'Bastion — primary', 'Bastion — primaire')} sub="MASTER" acc />
      <Box x={326} y={186} w={140} h={54} title={tx(lang, 'Bastion — backup', 'Bastion — secours')} sub="BACKUP" />
      <path d="M396 132 V186" className="ln-dash" />
      <circle cx={396} cy={159} r={13} className="box-acc" />
      <text x={396} y={163} textAnchor="middle" className="t-mono">VIP</text>
      <text x={396} y={268} textAnchor="middle" className="t-sm">{tx(lang, 'automatic failover / failback', 'failover / failback automatiques')}</text>
      {/* private network */}
      <Arrow d="M484 158 H520" />
      <rect x={522} y={40} width={146} height={240} rx={14} className="zone" />
      <text x={595} y={62} textAnchor="middle" className="t-sm">{tx(lang, 'Private network', 'Réseau privé')}</text>
      {[80, 142, 204].map((y, i) => (
        <Box key={y} x={538} y={y} w={114} h={46} title={tx(lang, `Private VM ${i + 1}`, `VM privée ${i + 1}`)} sub={tx(lang, 'no public IP', 'sans IP publique')} />
      ))}
      <text x={595} y={268} textAnchor="middle" className="t-sm">ProxyJump</text>
      {/* IaC */}
      <text x={14} y={296} className="t-mono">Terraform → {tx(lang, 'provisions', 'provisionne')}</text>
      <text x={14} y={316} className="t-mono">Ansible → {tx(lang, 'configures', 'configure')}</text>
    </Frame>
  );
}

export function TunisiaHubDiagram({ lang }: P) {
  return (
    <Frame label={tx(lang, 'TunisiaHub containers on Kubernetes inside an OpenStack private cloud', 'Conteneurs TunisiaHub sur Kubernetes dans un cloud privé OpenStack')} h={310}>
      <Box x={14} y={118} w={86} h={52} title={tx(lang, 'User', 'Utilisateur')} sub="HTTPS" />
      <Arrow d="M100 144 H146" acc />
      <rect x={148} y={20} width={518} height={250} rx={16} className="zone" />
      <text x={166} y={44} className="t-b">OpenStack</text>
      <text x={244} y={44} className="t-sm">{tx(lang, 'private cloud · networks & instances', 'cloud privé · réseaux et instances')}</text>
      <rect x={168} y={60} width={478} height={150} rx={14} className="zone-acc" />
      <text x={186} y={82} className="t-mono">Kubernetes</text>
      <Box x={186} y={100} w={128} h={70} title="Angular" sub={tx(lang, 'container · UI', 'conteneur · UI')} />
      <Arrow d="M314 135 H350" />
      <text x={332} y={127} textAnchor="middle" className="t-sm">REST</text>
      <Box x={352} y={100} w={128} h={70} title="Spring Boot" sub={tx(lang, 'container · API', 'conteneur · API')} />
      <Arrow d="M480 135 H498" />
      <Box x={500} y={100} w={128} h={70} title="MySQL" sub={tx(lang, 'container · data', 'conteneur · données')} />
      <Box x={186} y={222} w={178} h={36} title="Prometheus → Grafana" r={8} />
      <Box x={376} y={222} w={128} h={36} title="Helm · Ansible" r={8} />
      <text x={516} y={245} className="t-sm">{tx(lang, '← as stated in my CV', '← selon mon CV')}</text>
    </Frame>
  );
}

export function JenkinsDiagram({ lang }: P) {
  const ci = [tx(lang, 'Checkout', 'Checkout'), tx(lang, 'Structure checks', 'Contrôle structure'), tx(lang, 'Validate Compose', 'Validation Compose'), tx(lang, 'Build images', 'Build des images')];
  const cd = [tx(lang, 'Replace containers', 'Remplacer conteneurs'), tx(lang, 'Deploy (Compose)', 'Déployer (Compose)'), tx(lang, 'MySQL healthy?', 'MySQL sain ?'), tx(lang, 'Smoke tests', 'Tests de fumée')];
  return (
    <Frame label={tx(lang, 'Jenkins CI and CD pipeline stages', 'Étapes des pipelines Jenkins CI et CD')} h={300}>
      <Box x={14} y={118} w={86} h={52} title="Git" sub="push" />
      <Arrow d="M100 144 H134" acc />
      <rect x={136} y={22} width={186} height={246} rx={14} className="zone-acc" />
      <text x={229} y={46} textAnchor="middle" className="t-mono">Jenkins · CI</text>
      {ci.map((s, i) => <Box key={s} x={152} y={60 + i * 50} w={154} h={38} title={s} r={8} />)}
      <Arrow d="M322 144 H356" acc />
      <rect x={358} y={22} width={186} height={246} rx={14} className="zone-acc" />
      <text x={451} y={46} textAnchor="middle" className="t-mono">Jenkins · CD</text>
      {cd.map((s, i) => <Box key={s} x={374} y={60 + i * 50} w={154} h={38} title={s} r={8} />)}
      <Arrow d="M544 144 H570" />
      <rect x={572} y={60} width={96} height={170} rx={12} className="zone" />
      <text x={620} y={80} textAnchor="middle" className="t-sm">Docker</text>
      {['Angular', 'Spring Boot', 'MySQL'].map((s, i) => <Box key={s} x={582} y={92 + i * 44} w={76} h={34} title={s} r={7} />)}
    </Frame>
  );
}

export function CreatechDiagram({ lang }: P) {
  return (
    <Frame label={tx(lang, 'Microservices architecture secured by Keycloak', 'Architecture microservices sécurisée par Keycloak')} h={290}>
      <Box x={14} y={110} w={124} h={60} title="Angular" sub={tx(lang, 'user interface', 'interface')} />
      <Box x={196} y={20} w={150} h={52} title="Keycloak" sub={tx(lang, 'auth · roles · JWT', 'auth · rôles · JWT')} acc />
      <path d="M76 110 V46 H196" className="ln-acc" style={{ markerEnd: 'var(--mb)' }} />
      <text x={86} y={40} className="t-mono">JWT</text>
      <Arrow d="M138 140 H230" />
      <text x={184} y={132} textAnchor="middle" className="t-sm">REST</text>
      <rect x={232} y={96} width={236} height={176} rx={14} className="zone" />
      <text x={350} y={116} textAnchor="middle" className="t-sm">Spring Boot</text>
      <Box x={248} y={128} w={204} h={44} title={tx(lang, 'Project microservice', 'Microservice Projet')} />
      <Box x={248} y={206} w={204} h={44} title={tx(lang, 'Contact microservice', 'Microservice Contact')} />
      <Arrow d="M452 150 H520" />
      <Arrow d="M452 228 H520" />
      <Box x={522} y={128} w={92} h={44} title={tx(lang, 'Database', 'Base')} r={8} />
      <Box x={522} y={206} w={92} h={44} title={tx(lang, 'Database', 'Base')} r={8} />
      <Box x={522} y={30} w={140} h={44} title="Power BI" sub={tx(lang, 'dashboards', 'tableaux de bord')} />
    </Frame>
  );
}

export function KomutelDiagram({ lang }: P) {
  const ui = [tx(lang, 'KPI dashboard', 'Tableau de bord'), tx(lang, 'Employee view', 'Vue par employé'), tx(lang, 'Staff & schedules', 'Personnel, horaires')];
  const api = [tx(lang, 'Authentication', 'Authentification'), tx(lang, 'File import', 'Import des fichiers'), tx(lang, 'Attendance KPIs', 'Calcul des KPI'), tx(lang, 'Schedules · holidays', 'Horaires · fériés')];
  return (
    <Frame label={tx(lang, 'Attendance web application: React interface, Node.js / Express REST API, MySQL, Calendarific API', 'Application de suivi des présences : interface React, API REST Node.js / Express, MySQL, API Calendarific')} h={292}>
      <Box x={14} y={92} w={104} h={56} title={tx(lang, 'HR admin', 'Admin RH')} sub={tx(lang, 'web browser', 'navigateur')} />
      <Arrow d="M118 120 H138" acc />
      {/* Frontend */}
      <rect x={140} y={22} width={164} height={196} rx={14} className="zone-acc" />
      <text x={222} y={44} textAnchor="middle" className="t-mono">React</text>
      {ui.map((s, i) => <Box key={s} x={152} y={60 + i * 50} w={140} h={38} title={s} r={8} />)}
      <Arrow d="M304 120 H342" acc />
      <text x={323} y={110} textAnchor="middle" className="t-sm">REST</text>
      {/* Backend */}
      <rect x={344} y={22} width={178} height={196} rx={14} className="zone-acc" />
      <text x={433} y={44} textAnchor="middle" className="t-mono">Node.js · Express</text>
      {api.map((s, i) => <Box key={s} x={358} y={56 + i * 40} w={150} h={32} title={s} r={8} />)}
      {/* Services and data */}
      <Arrow d="M522 47 H552" acc />
      <Box x={554} y={22} w={120} h={50} title="Calendarific" sub={tx(lang, 'public holidays', 'jours fériés')} acc />
      <Arrow d="M522 120 H552" />
      <Box x={554} y={92} w={120} h={56} title="MySQL" sub={tx(lang, 'staff · events', 'données RH')} />
      <Arrow d="M554 193 H524" />
      <Box x={554} y={168} w={120} h={50} title={tx(lang, 'Clock exports', 'Exports pointage')} sub={tx(lang, 'raw files', 'fichiers bruts')} />
      {/* Tooling */}
      <path d="M433 218 V244" className="ln-dash" />
      <Box x={358} y={244} w={150} h={34} title={tx(lang, 'Postman · API tests', 'Postman · tests API')} r={8} />
      <text x={14} y={256} className="t-mono">Git · GitHub → {tx(lang, 'versioning', 'versionnage')}</text>
      <text x={14} y={276} className="t-mono">Agile · Scrum → {tx(lang, 'iterations', 'itérations')}</text>
    </Frame>
  );
}
