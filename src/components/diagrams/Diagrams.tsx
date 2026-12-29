import { createContext, useContext, useEffect, useId, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Lang } from '../../i18n/types';
import { useI18n } from '../../i18n/useI18n';

// Simplified, illustrative architecture diagrams.
// Generic names only — never real IP addresses, hostnames, internal VM names or figures.
// Every component explains its role on hover, tap or keyboard focus, and "Show the flow"
// walks through the main path step by step (no motion when reduced motion is requested).

type P = { lang: Lang };
type Node = { t: string; d: string };
type Nodes = Record<string, Node>;

type Ctx = { active: string | null; pinned: string | null; nodes: Nodes; enter: (id: string | null) => void; toggle: (id: string) => void };
const DiagramCtx = createContext<Ctx | null>(null);

const STEP_MS = 2200;

function Frame({ children, w = 680, h = 300, label, nodes, flow }: { children: ReactNode; w?: number; h?: number; label: string; nodes: Nodes; flow: string[] }) {
  const { t } = useI18n();
  const id = useId().replace(/:/g, '');
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [step, setStep] = useState<number | null>(null);
  const playing = step !== null;

  // Guided tour: one component every STEP_MS, then stop on the last one.
  useEffect(() => {
    if (step === null) return;
    if (step >= flow.length - 1) {
      const done = setTimeout(() => { setPinned(flow[flow.length - 1] ?? null); setStep(null); }, STEP_MS);
      return () => clearTimeout(done);
    }
    const next = setTimeout(() => setStep(step + 1), STEP_MS);
    return () => clearTimeout(next);
  }, [step, flow]);

  const active = hover ?? (playing ? flow[step] ?? null : pinned);
  const ctx: Ctx = {
    active,
    pinned,
    nodes,
    enter: setHover,
    toggle: (n) => { setStep(null); setPinned((p) => (p === n ? null : n)); },
  };
  const shown = active ? nodes[active] : undefined;

  return (
    <DiagramCtx.Provider value={ctx}>
      <div className="diagram">
        <svg className={`dg${playing ? ' is-playing' : ''}`} viewBox={`0 0 ${w} ${h}`} role="group" aria-label={label}>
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
      </div>
      <div className="dg-bar">
        <p className="dg-caption" aria-live={playing ? 'polite' : 'off'}>
          {shown ? (
            <>
              {playing && <span className="dg-step">{step! + 1}/{flow.length}</span>}
              <strong>{shown.t}</strong> — {shown.d}
            </>
          ) : (
            <span className="dg-hint">{t('diagramHint')}</span>
          )}
        </p>
        <button
          type="button"
          className="btn btn--sm dg-play"
          aria-pressed={playing}
          onClick={() => { setHover(null); setPinned(null); setStep(playing ? null : 0); }}
        >
          {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          {playing ? t('diagramStop') : t('diagramPlay')}
        </button>
      </div>
    </DiagramCtx.Provider>
  );
}

/** Line with an arrow head. `acc` = accent colour (main flow, animated during the tour). */
function Arrow({ d, acc, dash }: { d: string; acc?: boolean; dash?: boolean }) {
  return <path d={d} className={acc ? 'ln-acc' : dash ? 'ln-dash' : 'ln'} style={{ markerEnd: acc ? 'var(--mb)' : 'var(--ma)' }} />;
}

type BoxProps = { x: number; y: number; w: number; h: number; title: string; sub?: string; acc?: boolean; r?: number; id?: string; tab?: boolean };

/** A component of the diagram. With an `id`, it explains itself on hover, tap or focus. */
function Box({ x, y, w, h, title, sub, acc, r = 10, id, tab = true }: BoxProps) {
  const c = useContext(DiagramCtx);
  const node = id && c ? c.nodes[id] : undefined;
  const on = !!node && c!.active === id;
  const dim = !!c?.active && !on;
  const body = (
    <>
      <rect x={x} y={y} width={w} height={h} rx={r} className={acc ? 'box-acc' : 'box'} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 4.5)} textAnchor="middle" className="t-b">{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" className="t-sm">{sub}</text>}
    </>
  );
  if (!node || !c) return <g className={dim ? 'is-dim' : undefined}>{body}</g>;
  const onKey = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.toggle(id!); }
  };
  return (
    <g
      className={`dg-node${on ? ' is-on' : ''}${dim ? ' is-dim' : ''}`}
      role="button"
      tabIndex={tab ? 0 : -1}
      aria-label={`${node.t} — ${node.d}`}
      aria-pressed={c.pinned === id}
      onMouseEnter={() => c.enter(id!)}
      onMouseLeave={() => c.enter(null)}
      onFocus={() => c.enter(id!)}
      onBlur={() => c.enter(null)}
      onClick={() => c.toggle(id!)}
      onKeyDown={onKey}
    >
      {body}
    </g>
  );
}

const tx = (lang: Lang, en: string, fr: string) => (lang === 'fr' ? fr : en);

export function RifDiagram({ lang }: P) {
  const n: Nodes = {
    admin: { t: tx(lang, 'Administrator', 'Administrateur'), d: tx(lang, 'connects over SSH through a single entry point.', 'se connecte en SSH par un point d’entrée unique.') },
    entry: { t: tx(lang, 'Public entry', 'Entrée publique'), d: tx(lang, 'one public IP, which follows the active bastion, instead of one Floating IP per VM.', 'une seule IP publique, qui suit le bastion actif, au lieu d’une Floating IP par VM.') },
    primary: { t: tx(lang, 'Primary bastion', 'Bastion primaire'), d: tx(lang, 'the active SSH entry point; it holds the virtual IP while it is healthy.', 'le point d’entrée SSH actif ; il détient l’IP virtuelle tant qu’il est sain.') },
    vms: { t: tx(lang, 'Private VMs', 'VM privées'), d: tx(lang, 'no public IP; reached through the bastion with ProxyJump.', 'sans IP publique ; joignables via le bastion avec ProxyJump.') },
    vip: { t: tx(lang, 'Virtual IP (Keepalived · VRRP)', 'IP virtuelle (Keepalived · VRRP)'), d: tx(lang, 'moves to the backup if the primary fails, and back once it recovers.', 'passe sur le secours si le primaire tombe, puis revient quand il est rétabli.') },
    backup: { t: tx(lang, 'Backup bastion', 'Bastion de secours'), d: tx(lang, 'takes over automatically; an automated test checks failover and failback.', 'prend le relais automatiquement ; un test automatisé vérifie le failover et le failback.') },
  };
  return (
    <Frame nodes={n} flow={['admin', 'entry', 'primary', 'vms', 'vip', 'backup']} label={tx(lang, 'Bastion high-availability architecture on a private OpenStack cloud', 'Architecture haute disponibilité du bastion sur un cloud privé OpenStack')} h={330}>
      <Box id="admin" x={14} y={130} w={104} h={56} title={tx(lang, 'Administrator', 'Administrateur')} sub="SSH" />
      <Arrow d="M118 158 H160" />
      <Box id="entry" x={162} y={130} w={110} h={56} title={tx(lang, 'Public entry', 'Entrée publique')} sub={tx(lang, 'one public IP', 'une seule IP publique')} acc />
      <Arrow d="M272 158 H306" acc />
      {/* HA pair */}
      <rect x={308} y={40} width={176} height={240} rx={14} className="zone-acc" />
      <text x={396} y={62} textAnchor="middle" className="t-mono">Keepalived · VRRP</text>
      <Box id="primary" x={326} y={78} w={140} h={54} title={tx(lang, 'Bastion — primary', 'Bastion — primaire')} sub="MASTER" acc />
      <Box id="backup" x={326} y={186} w={140} h={54} title={tx(lang, 'Bastion — backup', 'Bastion — secours')} sub="BACKUP" />
      <path d="M396 132 V146 M396 172 V186" className="ln-dash" />
      <VipNode />
      <text x={396} y={268} textAnchor="middle" className="t-sm">{tx(lang, 'automatic failover / failback', 'failover / failback automatiques')}</text>
      {/* private network */}
      <Arrow d="M484 158 H520" acc />
      <rect x={522} y={40} width={146} height={240} rx={14} className="zone" />
      <text x={595} y={62} textAnchor="middle" className="t-sm">{tx(lang, 'Private network', 'Réseau privé')}</text>
      {[80, 142, 204].map((y, i) => (
        <Box key={y} id="vms" tab={i === 0} x={538} y={y} w={114} h={46} title={tx(lang, `Private VM ${i + 1}`, `VM privée ${i + 1}`)} sub={tx(lang, 'no public IP', 'sans IP publique')} />
      ))}
      <text x={595} y={268} textAnchor="middle" className="t-sm">ProxyJump</text>
      {/* IaC */}
      <text x={14} y={296} className="t-mono">Terraform → {tx(lang, 'provisions', 'provisionne')}</text>
      <text x={14} y={316} className="t-mono">Ansible → {tx(lang, 'configures', 'configure')}</text>
    </Frame>
  );
}

/** The VRRP virtual IP, drawn as a round node between the two bastions. */
function VipNode() {
  const c = useContext(DiagramCtx);
  const on = c?.active === 'vip';
  const node = c?.nodes.vip;
  if (!c || !node) return null;
  return (
    <g
      className={`dg-node${on ? ' is-on' : ''}${c.active && !on ? ' is-dim' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`${node.t} — ${node.d}`}
      aria-pressed={c.pinned === 'vip'}
      onMouseEnter={() => c.enter('vip')}
      onMouseLeave={() => c.enter(null)}
      onFocus={() => c.enter('vip')}
      onBlur={() => c.enter(null)}
      onClick={() => c.toggle('vip')}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.toggle('vip'); } }}
    >
      <circle cx={396} cy={159} r={14} className="box-acc" />
      <text x={396} y={163} textAnchor="middle" className="t-mono">VIP</text>
    </g>
  );
}

export function TunisiaHubDiagram({ lang }: P) {
  const n: Nodes = {
    user: { t: tx(lang, 'User', 'Utilisateur'), d: tx(lang, 'reaches the platform over HTTPS.', 'accède à la plateforme en HTTPS.') },
    angular: { t: 'Angular', d: tx(lang, 'frontend container serving the interface; it calls the API over REST.', 'conteneur frontend qui sert l’interface ; il appelle l’API en REST.') },
    spring: { t: 'Spring Boot', d: tx(lang, 'REST API container: accommodation, camping, carpooling and bookings.', 'conteneur de l’API REST : hébergement, camping, covoiturage et réservations.') },
    mysql: { t: 'MySQL', d: tx(lang, 'database container storing the platform data.', 'conteneur de base de données qui stocke les données de la plateforme.') },
    monitoring: { t: 'Prometheus → Grafana', d: tx(lang, 'Prometheus collects metrics and Grafana displays them — as stated in my CV.', 'Prometheus collecte les métriques et Grafana les affiche — selon mon CV.') },
    helm: { t: 'Helm · Ansible', d: tx(lang, 'Helm packages the Kubernetes deployment, Ansible automates configuration — as stated in my CV.', 'Helm package le déploiement Kubernetes, Ansible automatise la configuration — selon mon CV.') },
  };
  return (
    <Frame nodes={n} flow={['user', 'angular', 'spring', 'mysql', 'monitoring', 'helm']} label={tx(lang, 'TunisiaHub containers on Kubernetes inside an OpenStack private cloud', 'Conteneurs TunisiaHub sur Kubernetes dans un cloud privé OpenStack')} h={310}>
      <Box id="user" x={14} y={118} w={86} h={52} title={tx(lang, 'User', 'Utilisateur')} sub="HTTPS" />
      <Arrow d="M100 144 H146" acc />
      <rect x={148} y={20} width={518} height={250} rx={16} className="zone" />
      <text x={166} y={44} className="t-b">OpenStack</text>
      <text x={244} y={44} className="t-sm">{tx(lang, 'private cloud · networks & instances', 'cloud privé · réseaux et instances')}</text>
      <rect x={168} y={60} width={478} height={150} rx={14} className="zone-acc" />
      <text x={186} y={82} className="t-mono">Kubernetes</text>
      <Box id="angular" x={186} y={100} w={128} h={70} title="Angular" sub={tx(lang, 'container · UI', 'conteneur · UI')} />
      <Arrow d="M314 135 H350" acc />
      <text x={332} y={127} textAnchor="middle" className="t-sm">REST</text>
      <Box id="spring" x={352} y={100} w={128} h={70} title="Spring Boot" sub={tx(lang, 'container · API', 'conteneur · API')} />
      <Arrow d="M480 135 H498" acc />
      <Box id="mysql" x={500} y={100} w={128} h={70} title="MySQL" sub={tx(lang, 'container · data', 'conteneur · données')} />
      <Box id="monitoring" x={186} y={222} w={178} h={36} title="Prometheus → Grafana" r={8} />
      <Box id="helm" x={376} y={222} w={128} h={36} title="Helm · Ansible" r={8} />
      <text x={516} y={245} className="t-sm">{tx(lang, '← as stated in my CV', '← selon mon CV')}</text>
    </Frame>
  );
}

export function JenkinsDiagram({ lang }: P) {
  const ci = [
    { id: 'checkout', t: 'Checkout', d: tx(lang, 'fetches the source code from the repository.', 'récupère le code source depuis le dépôt.') },
    { id: 'structure', t: tx(lang, 'Structure checks', 'Contrôle structure'), d: tx(lang, 'checks that the expected project structure is present.', 'vérifie que la structure attendue du projet est présente.') },
    { id: 'validate', t: tx(lang, 'Validate Compose', 'Validation Compose'), d: tx(lang, 'validates the Docker Compose file before anything is built.', 'valide le fichier Docker Compose avant toute construction.') },
    { id: 'build', t: tx(lang, 'Build images', 'Build des images'), d: tx(lang, 'builds the backend and frontend Docker images.', 'construit les images Docker du backend et du frontend.') },
  ];
  const cd = [
    { id: 'replace', t: tx(lang, 'Replace containers', 'Remplacer conteneurs'), d: tx(lang, 'stops and removes the previous containers.', 'arrête et supprime les anciens conteneurs.') },
    { id: 'deploy', t: tx(lang, 'Deploy (Compose)', 'Déployer (Compose)'), d: tx(lang, 'starts the stack with Docker Compose on a dedicated network.', 'démarre la stack avec Docker Compose sur un réseau dédié.') },
    { id: 'health', t: tx(lang, 'MySQL healthy?', 'MySQL sain ?'), d: tx(lang, 'waits until the MySQL health check reports a healthy database.', 'attend que le health check MySQL signale une base saine.') },
    { id: 'smoke', t: tx(lang, 'Smoke tests', 'Tests de fumée'), d: tx(lang, 'smoke-tests the backend and the frontend once deployed.', 'teste rapidement le backend et le frontend une fois déployés.') },
  ];
  const run = [
    { id: 'c-angular', t: 'Angular', d: tx(lang, 'frontend container.', 'conteneur frontend.') },
    { id: 'c-spring', t: 'Spring Boot', d: tx(lang, 'backend API container.', 'conteneur de l’API backend.') },
    { id: 'c-mysql', t: 'MySQL', d: tx(lang, 'database container, with a health check.', 'conteneur de base de données, avec health check.') },
  ];
  const n: Nodes = {
    git: { t: 'Git', d: tx(lang, 'the source repository the CI pipeline starts from.', 'le dépôt source d’où part le pipeline CI.') },
    ...Object.fromEntries([...ci, ...cd, ...run].map((s) => [s.id, { t: s.t, d: s.d }])),
  };
  return (
    <Frame nodes={n} flow={['git', ...ci.map((s) => s.id), ...cd.map((s) => s.id), 'c-spring']} label={tx(lang, 'Jenkins CI and CD pipeline stages', 'Étapes des pipelines Jenkins CI et CD')} h={300}>
      <Box id="git" x={14} y={118} w={86} h={52} title="Git" sub="push" />
      <Arrow d="M100 144 H134" acc />
      <rect x={136} y={22} width={186} height={246} rx={14} className="zone-acc" />
      <text x={229} y={46} textAnchor="middle" className="t-mono">Jenkins · CI</text>
      {ci.map((s, i) => <Box key={s.id} id={s.id} x={152} y={60 + i * 50} w={154} h={38} title={s.t} r={8} />)}
      <Arrow d="M322 144 H356" acc />
      <rect x={358} y={22} width={186} height={246} rx={14} className="zone-acc" />
      <text x={451} y={46} textAnchor="middle" className="t-mono">Jenkins · CD</text>
      {cd.map((s, i) => <Box key={s.id} id={s.id} x={374} y={60 + i * 50} w={154} h={38} title={s.t} r={8} />)}
      <Arrow d="M544 144 H568" acc />
      <rect x={570} y={60} width={104} height={170} rx={12} className="zone" />
      <text x={622} y={80} textAnchor="middle" className="t-sm">Docker</text>
      {run.map((s, i) => <Box key={s.id} id={s.id} x={578} y={92 + i * 44} w={88} h={34} title={s.t} r={7} />)}
    </Frame>
  );
}

export function CreatechDiagram({ lang }: P) {
  const n: Nodes = {
    angular: { t: 'Angular', d: tx(lang, 'user interface consuming the microservices’ REST APIs.', 'interface qui consomme les API REST des microservices.') },
    keycloak: { t: 'Keycloak', d: tx(lang, 'centralised authentication and roles, with JWT tokens.', 'authentification et rôles centralisés, avec des jetons JWT.') },
    project: { t: tx(lang, 'Project microservice', 'Microservice Projet'), d: tx(lang, 'sprints, features, tasks and risks.', 'sprints, fonctionnalités, tâches et risques.') },
    contact: { t: tx(lang, 'Contact microservice', 'Microservice Contact'), d: tx(lang, 'project resources.', 'ressources du projet.') },
    db: { t: tx(lang, 'Database', 'Base de données'), d: tx(lang, 'each microservice owns its own database.', 'chaque microservice possède sa propre base.') },
    powerbi: { t: 'Power BI', d: tx(lang, 'dashboards for project analytics.', 'tableaux de bord d’analyse des projets.') },
  };
  return (
    <Frame nodes={n} flow={['angular', 'keycloak', 'project', 'contact', 'db', 'powerbi']} label={tx(lang, 'Microservices architecture secured by Keycloak', 'Architecture microservices sécurisée par Keycloak')} h={290}>
      <Box id="angular" x={14} y={110} w={124} h={60} title="Angular" sub={tx(lang, 'user interface', 'interface')} />
      <Box id="keycloak" x={196} y={20} w={150} h={52} title="Keycloak" sub={tx(lang, 'auth · roles · JWT', 'auth · rôles · JWT')} acc />
      <path d="M76 110 V46 H196" className="ln-acc" style={{ markerEnd: 'var(--mb)' }} />
      <text x={86} y={40} className="t-mono">JWT</text>
      <Arrow d="M138 140 H230" acc />
      <text x={184} y={132} textAnchor="middle" className="t-sm">REST</text>
      <rect x={232} y={96} width={236} height={176} rx={14} className="zone" />
      <text x={350} y={116} textAnchor="middle" className="t-sm">Spring Boot</text>
      <Box id="project" x={248} y={128} w={204} h={44} title={tx(lang, 'Project microservice', 'Microservice Projet')} />
      <Box id="contact" x={248} y={206} w={204} h={44} title={tx(lang, 'Contact microservice', 'Microservice Contact')} />
      <Arrow d="M452 150 H520" />
      <Arrow d="M452 228 H520" />
      <Box id="db" x={522} y={128} w={92} h={44} title={tx(lang, 'Database', 'Base')} r={8} />
      <Box id="db" tab={false} x={522} y={206} w={92} h={44} title={tx(lang, 'Database', 'Base')} r={8} />
      <Box id="powerbi" x={522} y={30} w={140} h={44} title="Power BI" sub={tx(lang, 'dashboards', 'tableaux de bord')} />
    </Frame>
  );
}

export function KomutelDiagram({ lang }: P) {
  const ui = [
    { id: 'kpi', t: tx(lang, 'KPI dashboard', 'Tableau de bord'), d: tx(lang, 'attendance rate, absences, late arrivals, statistics by department and trends.', 'taux de présence, absences, retards, statistiques par département et tendances.') },
    { id: 'employee', t: tx(lang, 'Employee view', 'Vue par employé'), d: tx(lang, 'searchable by name or ID: days worked, absences, late arrivals, leave and hours.', 'recherche par nom ou matricule : jours travaillés, absences, retards, congés et heures.') },
    { id: 'staff', t: tx(lang, 'Staff & schedules', 'Personnel, horaires'), d: tx(lang, 'staff management and configurable schedules (standard, summer, Ramadan).', 'gestion du personnel et horaires configurables (normal, été, Ramadan).') },
  ];
  const api = [
    { id: 'auth', t: tx(lang, 'Authentication', 'Authentification'), d: tx(lang, 'administrator sign-in, sign-up, password change and reset.', 'connexion, inscription, changement et réinitialisation du mot de passe.') },
    { id: 'import', t: tx(lang, 'File import', 'Import des fichiers'), d: tx(lang, 'imports the staff file and entry / exit event files, synchronised in MySQL.', 'importe le fichier du personnel et les événements d’entrée / sortie, synchronisés dans MySQL.') },
    { id: 'kpis', t: tx(lang, 'Attendance KPIs', 'Calcul des KPI'), d: tx(lang, 'computes hours, late arrivals and absences from the configured schedules.', 'calcule heures, retards et absences selon les horaires configurés.') },
    { id: 'holidays', t: tx(lang, 'Schedules · holidays', 'Horaires · fériés'), d: tx(lang, 'applies work schedules and excludes public holidays from the calculations.', 'applique les horaires et exclut les jours fériés des calculs.') },
  ];
  const n: Nodes = {
    admin: { t: tx(lang, 'HR admin', 'Admin RH'), d: tx(lang, 'uses the web application in a browser.', 'utilise l’application web dans un navigateur.') },
    ...Object.fromEntries([...ui, ...api].map((s) => [s.id, { t: s.t, d: s.d }])),
    calendarific: { t: 'Calendarific', d: tx(lang, 'public API providing Tunisian public holidays.', 'API publique qui fournit les jours fériés tunisiens.') },
    mysql: { t: 'MySQL', d: tx(lang, 'stores staff data and attendance events.', 'stocke les données du personnel et les événements de présence.') },
    exports: { t: tx(lang, 'Clock exports', 'Exports pointage'), d: tx(lang, 'raw export files from the time clock, imported by the API.', 'fichiers bruts exportés par la pointeuse, importés par l’API.') },
    postman: { t: 'Postman', d: tx(lang, 'the API endpoints were tested with Postman.', 'les endpoints de l’API ont été testés avec Postman.') },
  };
  return (
    <Frame nodes={n} flow={['exports', 'import', 'mysql', 'holidays', 'calendarific', 'kpis', 'kpi', 'employee']} label={tx(lang, 'Attendance web application: React interface, Node.js / Express REST API, MySQL, Calendarific API', 'Application de suivi des présences : interface React, API REST Node.js / Express, MySQL, API Calendarific')} h={292}>
      <Box id="admin" x={14} y={92} w={104} h={56} title={tx(lang, 'HR admin', 'Admin RH')} sub={tx(lang, 'web browser', 'navigateur')} />
      <Arrow d="M118 120 H138" acc />
      {/* Frontend */}
      <rect x={140} y={22} width={164} height={196} rx={14} className="zone-acc" />
      <text x={222} y={44} textAnchor="middle" className="t-mono">React</text>
      {ui.map((s, i) => <Box key={s.id} id={s.id} x={152} y={60 + i * 50} w={140} h={38} title={s.t} r={8} />)}
      <Arrow d="M304 120 H342" acc />
      <text x={323} y={110} textAnchor="middle" className="t-sm">REST</text>
      {/* Backend */}
      <rect x={344} y={22} width={178} height={196} rx={14} className="zone-acc" />
      <text x={433} y={44} textAnchor="middle" className="t-mono">Node.js · Express</text>
      {api.map((s, i) => <Box key={s.id} id={s.id} x={358} y={56 + i * 40} w={150} h={32} title={s.t} r={8} />)}
      {/* Services and data */}
      <Arrow d="M522 47 H552" acc />
      <Box id="calendarific" x={554} y={22} w={120} h={50} title="Calendarific" sub={tx(lang, 'public holidays', 'jours fériés')} acc />
      <Arrow d="M522 120 H552" />
      <Box id="mysql" x={554} y={92} w={120} h={56} title="MySQL" sub={tx(lang, 'staff · events', 'données RH')} />
      <Arrow d="M554 193 H524" />
      <Box id="exports" x={554} y={168} w={120} h={50} title={tx(lang, 'Clock exports', 'Exports pointage')} sub={tx(lang, 'raw files', 'fichiers bruts')} />
      {/* Tooling */}
      <path d="M433 218 V244" className="ln-dash" />
      <Box id="postman" x={358} y={244} w={150} h={34} title={tx(lang, 'Postman · API tests', 'Postman · tests API')} r={8} />
      <text x={14} y={256} className="t-mono">Git · GitHub → {tx(lang, 'versioning', 'versionnage')}</text>
      <text x={14} y={276} className="t-mono">Agile · Scrum → {tx(lang, 'iterations', 'itérations')}</text>
    </Frame>
  );
}
