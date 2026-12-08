import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { gaMeasurementId } from '../lib/analytics';
import { aiPrinciples, aiToolGroups, identity, navigation, projects, publicAsset, skillGroups } from '../lib/portfolio-data';

describe('portfolio data integrity', () => {
  it('uses a well-formed Google Analytics measurement ID', () => {
    expect(gaMeasurementId).toMatch(/^G-[A-Z0-9]{10}$/);
  });

  it('uses unique navigation and project identifiers', () => {
    expect(new Set(navigation.map((item) => item.id)).size).toBe(navigation.length);
    expect(new Set(projects.map((project) => project.id)).size).toBe(projects.length);
  });

  it('keeps project media and public links valid', () => {
    for (const project of projects) {
      // Client work can live in a private repository, so a source link is optional.
      if (project.sourceUrl) expect(project.sourceUrl).toMatch(/^https:\/\/github\.com\/ProgJosh\//);
      if (project.liveUrl) expect(project.liveUrl).toMatch(/^https:\/\//);
      expect(existsSync(join(process.cwd(), 'public', project.image.replace(publicAsset('/'), '')))).toBe(true);
      expect(project.technologies.length).toBeGreaterThan(2);
    }
  });

  it('leads with the Joie Official client website and never links its private repository', () => {
    expect(projects[0]).toMatchObject({ id: 'joie-official', liveUrl: 'https://joieofficial.com/', engagement: 'Freelance client project' });
    expect(projects[0].sourceUrl).toBeUndefined();
    expect(projects[0].status).toMatch(/payment setup/);
  });

  it('keeps verified identity links fully configured', () => {
    expect(identity.email).toMatch(/@/);
    expect(identity.github).toMatch(/^https:\/\/github\.com\//);
    expect(identity.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\//);
    expect(identity.calendly).toMatch(/^https:\/\/calendly\.com\/[\w-]+$/);
    expect(identity.whatsapp).toMatch(/^https:\/\/wa\.me\/\d+$/);
    expect(identity.viber).toMatch(/^https:\/\/viber\.me\/\d+$/);
    expect(identity.whatsapp.split('/').at(-1)).toBe(identity.viber.split('/').at(-1));
    if (identity.instagram) expect(identity.instagram).toMatch(/^https:\/\/(?:www\.)?instagram\.com\/[^/]+\/?$/);
    expect(existsSync(join(process.cwd(), 'public', identity.resume.replace(publicAsset('/'), '')))).toBe(true);
  });

  it('includes the current alumni and travel projects instead of the retired booking presentation', () => {
    expect(projects.some((project) => project.id === 'alumni-gallery')).toBe(true);
    expect(projects.some((project) => project.id === 'alder-tide')).toBe(true);
    expect(projects.some((project) => project.id === 'booksync')).toBe(false);
    for (const id of ['alumni-gallery', 'alder-tide']) {
      const project = projects.find((entry) => entry.id === id)!;
      expect(project.status).toMatch(/fictional/);
      expect(project.technologies).toContain('TypeScript');
      expect(project.image).toMatch(/\.webp$/);
    }
  });

  it('documents every AI agent with a purpose, project context, and verifiable evidence', () => {
    const tools = aiToolGroups.flatMap((group) => group.tools);
    expect(tools.length).toBeGreaterThanOrEqual(3);
    expect(new Set(tools.map((tool) => tool.id)).size).toBe(tools.length);
    for (const tool of tools) {
      expect(tool.usedFor.length).toBeGreaterThan(40);
      expect(tool.projects.length).toBeGreaterThan(0);
      expect(tool.evidence).toBeTruthy();
      if (tool.evidenceUrl) {
        expect(tool.evidenceUrl).toMatch(/^https:\/\/github\.com\//);
        // The freelance Portfolio repository is private, so a public visitor could not open it.
        expect(tool.evidenceUrl).not.toMatch(/github\.com\/ProgJosh\/Portfolio(\/|$)/);
      }
    }
    expect(navigation.some((item) => item.id === 'ai-tools')).toBe(true);
    expect(aiPrinciples).toHaveLength(4);
  });

  it('summarizes the flagged AI tools in the skills section and links to their section', () => {
    const group = skillGroups.find((entry) => entry.title === 'AI-assisted development');
    expect(group).toBeDefined();
    const flagged = aiToolGroups.flatMap((entry) => entry.tools).filter((tool) => tool.inSkills).map((tool) => tool.name);
    expect(flagged.length).toBeGreaterThan(0);
    expect(group!.skills.map((skill) => skill.name)).toEqual(flagged);
    expect(flagged).toEqual(expect.arrayContaining(['Claude Code', 'Amazon Q Developer', 'OpenAI Codex', 'OpenCode']));
    for (const skill of group!.skills) {
      expect(navigation.some((item) => item.id === skill.anchor)).toBe(true);
      expect(skill.sourceUrl).toBeUndefined();
    }
  });

  it('uses local technology logos with readable labels and project evidence', () => {
    const skills = skillGroups.flatMap((group) => group.skills);
    for (const skill of skills.filter((item) => item.icon)) {
      expect(skill.name.length).toBeGreaterThan(1);
      expect(skill.sourceUrl).toMatch(/^https:\/\/github\.com\/ProgJosh/);
      expect(skill.evidence).toBeTruthy();
      expect(existsSync(join(process.cwd(), 'public', skill.icon!))).toBe(true);
    }
    for (const name of ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'PHP', 'Next.js', 'NestJS', 'PostgreSQL', 'Prisma']) {
      expect(skills.find((skill) => skill.name === name)?.icon).toMatch(/\.svg$/);
    }
  });
});
