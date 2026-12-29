import {
  siAngular, siAnsible, siDocker, siFirebase, siGit, siGitea, siGithub, siGithubactions, siGrafana, siHelm,
  siJenkins, siKeycloak, siKubernetes, siLinux, siMysql, siNginx, siNodedotjs, siOpenstack, siPrometheus,
  siPostman, siExpress, siPython, siReact, siSpringboot, siStripe, siSymfony, siTerraform, siTypescript, siUbuntu,
  type SimpleIcon,
} from 'simple-icons';
import { BarChart3, Braces, CalendarDays, Cloud, Coffee, KeyRound, Network, Route, ShieldCheck, Terminal, Users, type LucideIcon } from 'lucide-react';
import { tech, type GenericIcon, type TechId } from '../content/tech';

// Only the logos listed here end up in the bundle (named imports are tree-shaken).
const brandIcons: Record<string, SimpleIcon> = {
  angular: siAngular, ansible: siAnsible, docker: siDocker, firebase: siFirebase, git: siGit, gitea: siGitea,
  github: siGithub, githubactions: siGithubactions, grafana: siGrafana, helm: siHelm, jenkins: siJenkins,
  keycloak: siKeycloak, kubernetes: siKubernetes, linux: siLinux, mysql: siMysql, nginx: siNginx,
  nodedotjs: siNodedotjs, express: siExpress, postman: siPostman, openstack: siOpenstack, prometheus: siPrometheus, python: siPython, react: siReact,
  springboot: siSpringboot, stripe: siStripe, symfony: siSymfony, terraform: siTerraform,
  typescript: siTypescript, ubuntu: siUbuntu,
};

const generic: Record<GenericIcon, LucideIcon> = {
  cloud: Cloud, chart: BarChart3, terminal: Terminal, shield: ShieldCheck, network: Network,
  users: Users, key: KeyRound, route: Route, coffee: Coffee, braces: Braces, calendar: CalendarDays,
};

/** Very dark brand colours are drawn in the text colour so they stay visible in dark mode. */
function isTooDark(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
}

type Props = { id: TechId; size?: number; mono?: boolean; className?: string };

export function TechLogo({ id, size = 20, mono = false, className }: Props) {
  const t = tech[id];
  if (t.icon.kind === 'brand') {
    const icon = brandIcons[t.icon.slug];
    if (icon) {
      const fill = mono || isTooDark(icon.hex) ? 'currentColor' : `#${icon.hex}`;
      return (
        <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d={icon.path} fill={fill} />
        </svg>
      );
    }
  }
  const Icon = t.icon.kind === 'generic' ? generic[t.icon.name] : Cloud;
  return <Icon className={className} size={size} strokeWidth={1.8} aria-hidden="true" />;
}
