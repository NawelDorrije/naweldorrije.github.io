import { beforeEach, describe, expect, it } from 'vitest';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { I18nProvider } from '../i18n/I18nProvider';
import { projects } from '../content/projects';

function renderApp() {
  return render(
    <I18nProvider>
      <App />
    </I18nProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
  history.replaceState(null, '', '/');
});

describe('portfolio', () => {
  it('renders the hero in English by default, with the three calls to action', () => {
    renderApp();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Nawel');
    expect(screen.getByText('Cloud & DevOps Engineering Student')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore My Projects/ })).toHaveAttribute('href', '#projects');
    expect(screen.getAllByRole('link', { name: /Download CV/ })[0]).toHaveAttribute('href', '/cv/Nawel-Dorrije-CV.pdf');
    expect(screen.getByRole('link', { name: /Contact Me/ })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('img', { name: /Portrait of Nawel Dorrije/ })).toBeInTheDocument();
  });

  it('switches to French and remembers the choice', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('button', { name: 'FR' }));
    expect(screen.getByText('Élève ingénieure Cloud & DevOps')).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('fr');
    expect(localStorage.getItem('nd-lang')).toBe('fr');
  });

  it('uses the light theme by default and toggles to dark', async () => {
    const user = userEvent.setup();
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
    renderApp();
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(meta.content).toBe('#ffffff');
    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(meta.content).toBe('#071325');
    expect(localStorage.getItem('nd-theme')).toBe('dark');
    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }));
    expect(meta.content).toBe('#ffffff');
    meta.remove();
  });

  it('filters projects by category', async () => {
    const user = userEvent.setup();
    renderApp();
    const section = document.getElementById('projects')!;
    const filters = within(section).getByRole('group', { name: 'Filter projects' });
    await user.click(within(filters).getByRole('button', { name: 'Full Stack' }));
    const cards = within(section).getAllByRole('heading', { level: 3 });
    const expected = projects.filter((p) => p.categories.includes('fullstack')).length;
    expect(cards).toHaveLength(expected);
    await user.click(within(filters).getByRole('button', { name: 'Infrastructure as Code' }));
    expect(within(section).getAllByRole('heading', { level: 3 })).toHaveLength(projects.filter((p) => p.categories.includes('iac')).length);
  });

  it('opens a case study as a deep-linkable dialog', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('button', { name: /View case study — CI\/CD Pipeline/ }));
    const title = await screen.findByRole('heading', { level: 2, name: 'CI/CD Pipeline with Jenkins & Docker' });
    expect(title).toHaveFocus();
    expect(location.hash).toBe('#case-jenkins-cicd');
    expect(screen.getByRole('link', { name: /View on GitHub/ })).toHaveAttribute('href', 'https://github.com/NawelDorrije/DevOps-AppGestionDesProjets');
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(location.hash).toBe('#projects');
  });

  it('organises a case study in three keyboard-accessible tabs', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('button', { name: /View case study — CI\/CD Pipeline/ }));
    const tabs = await screen.findAllByRole('tab');
    expect(tabs.map((x) => x.textContent)).toEqual(['Overview', 'Architecture', 'Contributions']);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Context & goal');
    tabs[0]!.focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Architecture' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Architecture' })).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Simplified architecture');
    await user.click(screen.getByRole('tab', { name: 'Contributions' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('My contributions');
    // The repository link stays reachable from every tab.
    expect(screen.getByRole('link', { name: /View on GitHub/ })).toBeInTheDocument();
  });

  it('explains each diagram component on focus and on click', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('button', { name: /View case study — CI\/CD Pipeline/ }));
    await user.click(await screen.findByRole('tab', { name: 'Architecture' }));
    const panel = screen.getByRole('tabpanel');
    expect(panel).toHaveTextContent('Hover, tap or tab to a component');
    const build = within(panel).getByRole('button', { name: /^Build images — / });
    act(() => build.focus());
    expect(panel).toHaveTextContent('builds the backend and frontend Docker images');
    await user.click(build);
    expect(build).toHaveAttribute('aria-pressed', 'true');
    expect(within(panel).getByRole('button', { name: /Show the flow/ })).toHaveAttribute('aria-pressed', 'false');
  });

  it('shows skill usages that open the matching case study', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(within(screen.getByRole('group', { name: 'Skill domains' })).getByRole('button', { name: 'Infrastructure as Code' }));
    const panel = document.getElementById('skill-panel')!;
    expect(within(panel).getByText('Terraform')).toBeInTheDocument();
    await user.click(within(panel).getAllByRole('button', { name: 'Private Cloud Automation & High Availability' })[0]!);
    expect(await screen.findByRole('heading', { level: 2, name: 'Private Cloud Automation & High Availability' })).toBeInTheDocument();
  });

  it('ends with a personal footer: role, signature, section links, contact and privacy', async () => {
    const user = userEvent.setup();
    renderApp();
    const footer = document.querySelector('footer.footer') as HTMLElement;
    expect(footer).toHaveTextContent('Cloud & DevOps Engineering');
    expect(footer).toHaveTextContent('Building Reliable, Scalable & Automated Infrastructure.');
    expect(footer).toHaveTextContent(`© ${new Date().getFullYear()} Nawel Dorrije`);
    const nav = within(footer).getByRole('navigation', { name: 'Sections' });
    expect(within(nav).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(['#about', '#skills', '#projects', '#experience', '#education', '#contact']);
    expect(within(footer).getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
    expect(within(footer).getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
    await user.click(within(footer).getByRole('button', { name: 'Privacy' }));
    expect(await screen.findByRole('heading', { name: 'Privacy notice' })).toBeInTheDocument();
  });

  it('lists certifications with verification links', () => {
    renderApp();
    const links = screen.getAllByRole('link', { name: /Verify credential/ });
    expect(links.length).toBeGreaterThanOrEqual(5);
    links.forEach((a) => expect(a).toHaveAttribute('target', '_blank'));
  });

  it('separates training badges, course certificates and participation badges', () => {
    renderApp();
    const section = document.getElementById('education')!;
    for (const name of ['Training badges', 'Hedera certificates of completion', 'Online course certificates', 'Participation badges']) {
      expect(within(section).getByRole('heading', { level: 3, name })).toBeInTheDocument();
    }
    // Short display titles, official titles kept for screen readers.
    expect(within(section).getByRole('heading', { level: 4, name: 'Cloud Operations' })).toBeInTheDocument();
    expect(within(section).getByRole('link', { name: /AWS Academy Graduate – Cloud Operations – Training Badge/ })).toHaveAttribute('href', expect.stringContaining('credly.com'));
    // Hedera: issued by The Hashgraph Association, each with its own verification link.
    const hcda = within(section).getByRole('link', { name: /Verify credential.*Hedera Certified Developer Associate HCDA/ });
    expect(hcda).toHaveAttribute('href', expect.stringMatching(/^https:\/\/certs\.hashgraphdev\.com\//));
    const verify = within(section).getAllByRole('link', { name: /^Verify credential/ });
    expect(verify.filter((a) => a.getAttribute('href')!.startsWith('https://certs.hashgraphdev.com/'))).toHaveLength(3);
    // One wording for every credential, whatever its kind.
    expect(section.querySelectorAll('a.verify')).toHaveLength(verify.length);
  });
});
