// Registry of technologies shown on the site.
// `icon` is either a Simple Icons slug (official logo, CC0) or a generic Lucide icon name
// for technologies whose logo is not available there.

export type TechIcon = { kind: 'brand'; slug: string } | { kind: 'generic'; name: GenericIcon };
export type GenericIcon = 'cloud' | 'chart' | 'terminal' | 'shield' | 'network' | 'users' | 'key' | 'route' | 'coffee' | 'braces' | 'calendar';

export type Tech = { id: string; label: string; icon: TechIcon };

const brand = (slug: string): TechIcon => ({ kind: 'brand', slug });
const generic = (name: GenericIcon): TechIcon => ({ kind: 'generic', name });

export const tech = {
  openstack: { id: 'openstack', label: 'OpenStack', icon: brand('openstack') },
  aws: { id: 'aws', label: 'AWS', icon: generic('cloud') },
  terraform: { id: 'terraform', label: 'Terraform', icon: brand('terraform') },
  ansible: { id: 'ansible', label: 'Ansible', icon: brand('ansible') },
  docker: { id: 'docker', label: 'Docker', icon: brand('docker') },
  compose: { id: 'compose', label: 'Docker Compose', icon: brand('docker') },
  kubernetes: { id: 'kubernetes', label: 'Kubernetes', icon: brand('kubernetes') },
  helm: { id: 'helm', label: 'Helm', icon: brand('helm') },
  git: { id: 'git', label: 'Git', icon: brand('git') },
  github: { id: 'github', label: 'GitHub', icon: brand('github') },
  githubactions: { id: 'githubactions', label: 'GitHub Actions', icon: brand('githubactions') },
  gitea: { id: 'gitea', label: 'Gitea Actions', icon: brand('gitea') },
  jenkins: { id: 'jenkins', label: 'Jenkins', icon: brand('jenkins') },
  prometheus: { id: 'prometheus', label: 'Prometheus', icon: brand('prometheus') },
  grafana: { id: 'grafana', label: 'Grafana', icon: brand('grafana') },
  linux: { id: 'linux', label: 'Linux', icon: brand('linux') },
  ubuntu: { id: 'ubuntu', label: 'Ubuntu', icon: brand('ubuntu') },
  ssh: { id: 'ssh', label: 'SSH · ProxyJump', icon: generic('terminal') },
  bastion: { id: 'bastion', label: 'Bastion host', icon: generic('shield') },
  keepalived: { id: 'keepalived', label: 'Keepalived (VRRP)', icon: generic('network') },
  nginx: { id: 'nginx', label: 'Nginx', icon: brand('nginx') },
  keycloak: { id: 'keycloak', label: 'Keycloak', icon: brand('keycloak') },
  powershell: { id: 'powershell', label: 'PowerShell', icon: generic('terminal') },
  java: { id: 'java', label: 'Java', icon: generic('coffee') },
  springboot: { id: 'springboot', label: 'Spring Boot', icon: brand('springboot') },
  angular: { id: 'angular', label: 'Angular', icon: brand('angular') },
  react: { id: 'react', label: 'React', icon: brand('react') },
  node: { id: 'node', label: 'Node.js', icon: brand('nodedotjs') },
  express: { id: 'express', label: 'Express.js', icon: brand('express') },
  restapi: { id: 'restapi', label: 'REST API', icon: generic('braces') },
  postman: { id: 'postman', label: 'Postman', icon: brand('postman') },
  calendarific: { id: 'calendarific', label: 'Calendarific API', icon: generic('calendar') },
  symfony: { id: 'symfony', label: 'Symfony', icon: brand('symfony') },
  javafx: { id: 'javafx', label: 'JavaFX', icon: generic('coffee') },
  python: { id: 'python', label: 'Python', icon: brand('python') },
  typescript: { id: 'typescript', label: 'TypeScript', icon: brand('typescript') },
  mysql: { id: 'mysql', label: 'MySQL', icon: brand('mysql') },
  sql: { id: 'sql', label: 'SQL · PL/SQL', icon: generic('chart') },
  firebase: { id: 'firebase', label: 'Firebase', icon: brand('firebase') },
  powerbi: { id: 'powerbi', label: 'Power BI', icon: generic('chart') },
  stripe: { id: 'stripe', label: 'Stripe', icon: brand('stripe') },
  scrum: { id: 'scrum', label: 'Agile · Scrum', icon: generic('users') },
} satisfies Record<string, Tech>;

export type TechId = keyof typeof tech;
