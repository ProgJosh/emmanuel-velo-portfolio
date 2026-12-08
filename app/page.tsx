import type { CSSProperties } from 'react';
import Image from 'next/image';
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Code2,
  Globe,
  Mail,
  MessageCircle,
  PhoneCall,
  UsersRound,
} from 'lucide-react';
import { AiTools } from '@/components/ai-tools';
import { CalendlyLink } from '@/components/calendly-link';
import { Dock } from '@/components/dock';
import { FlipClock } from '@/components/live-clock';
import { PortfolioErrorBoundary } from '@/components/portfolio-error-boundary';
import { ProjectShowcase } from '@/components/project-showcase';
import { RevealController, SiteNavigation } from '@/components/site-shell';
import { SnapshotCard } from '@/components/snapshot-card';
import { TechnologyList } from '@/components/technology-list';
import { identity, navigation, projects, publicAsset, skillGroups } from '@/lib/portfolio-data';

const latest = projects[0];
const latestUrl = latest.liveUrl!;
const logos = skillGroups.flatMap((group) => group.skills).filter((skill) => skill.icon);
const wallNames = ['React', 'TypeScript', 'Next.js', 'NestJS', 'Laravel', 'PHP', 'Node.js', 'PostgreSQL', 'MySQL', 'Tailwind CSS', 'Docker', 'Vite'];
const wall = wallNames.flatMap((name) => logos.filter((skill) => skill.name === name));
const marquee = wall.slice(0, 6);
const mix = (['Business systems', 'Commerce', 'Cross-platform'] as const).map((filter) => ({ filter, count: projects.filter((project) => project.filter === filter).length }));
const largest = Math.max(...mix.map((entry) => entry.count));

function InstagramMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteNavigation />
      <RevealController />

      <main id="main-content">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <a className="hero-proof blur-in" href="#projects">
                <span className="faces" aria-hidden="true">
                  {projects.slice(0, 3).map((project) => <Image key={project.id} src={project.image} alt="" width={34} height={34} />)}
                  <span className="faces-more">+{projects.length - 3}</span>
                </span>
                <span><b>{projects.length} projects</b> in this portfolio</span>
              </a>
              <h1 id="hero-title" className="blur-in" style={{ '--d': '80ms' } as CSSProperties}>Web Developer building for real work</h1>
              <p className="hero-intro blur-in" style={{ '--d': '160ms' } as CSSProperties}>I’m <b>{identity.name}</b> from {identity.location}. I design and develop reliable digital products that combine thoughtful user experience, maintainable code, and practical business functionality.</p>
              <div className="hero-actions blur-in" style={{ '--d': '240ms' } as CSSProperties}>
                <a className="button button-primary" href="#projects">View my work <ArrowDownRight aria-hidden="true" /></a>
                <a className="button button-store" href={latestUrl} target="_blank" rel="noopener noreferrer"><Globe aria-hidden="true" /><span><small>Latest client site</small>joieofficial.com</span></a>
              </div>
              <div className="hero-links blur-in" style={{ '--d': '300ms' } as CSSProperties} aria-label="Professional links">
                <a href={identity.resume} download>Résumé <ArrowDownRight aria-hidden="true" /></a>
                <a href={identity.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden="true" /></a>
                <a href={identity.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight aria-hidden="true" /></a>
                <CalendlyLink>Book a call <CalendarDays aria-hidden="true" /></CalendlyLink>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-photo blur-in" style={{ '--d': '120ms' } as CSSProperties}>
                <Image src={publicAsset('/portrait-cutout.webp')} alt={`${identity.name} wearing a black suit jacket`} width={1000} height={1000} loading="eager" />
              </div>

              <div className="float-card float-glass blur-in" style={{ '--d': '260ms' } as CSSProperties}>
                <p className="float-title">A stack from real repositories</p>
                <div className="marquee" aria-hidden="true">
                  <div className="marquee-track">
                    {[...marquee, ...marquee].map((skill, index) => <span key={`${skill.name}-${index}`}><Image src={publicAsset(skill.icon!)} alt="" width={16} height={16} />{skill.name}</span>)}
                  </div>
                </div>
                <a className="circle-link" href="#skills">Browse the skills <span aria-hidden="true">→</span></a>
              </div>

              <div className="float-card float-stat blur-in" style={{ '--d': '340ms' } as CSSProperties}>
                <p className="float-title">What I have built</p>
                <ul className="mix">
                  {mix.map((entry) => (
                    <li key={entry.filter}><span>{entry.filter}</span><b>{entry.count}</b><i style={{ '--w': entry.count / largest } as CSSProperties} aria-hidden="true" /></li>
                  ))}
                </ul>
                <p className="float-big">{projects.length}</p>
                <p className="float-cap">projects with case studies</p>
                <a className="circle-link" href="#projects">Explore the projects <span aria-hidden="true">→</span></a>
              </div>

              <div className="float-card float-dark blur-in" style={{ '--d': '420ms' } as CSSProperties}>
                <p className="float-title">Latest freelance website, live</p>
                <p className="float-mono">{'joieofficial.com   ✓ live\ndress rental       Antipolo\nReact · Hono       Supabase\nrole               full-stack'}</p>
                <a className="circle-link" href="#latest-work">See what I built <span aria-hidden="true">→</span></a>
              </div>
            </div>
          </div>
        </section>

        <div className="canvas">
          <section className="wrap intro-band" aria-labelledby="intro-title" data-reveal>
            <h2 id="intro-title">Turn <button type="button" className="def" aria-label="requirements" aria-describedby="requirement-def">requirements<span className="def-pop" role="tooltip" id="requirement-def"><span className="def-word">requirement</span><span className="def-say">noun</span><span>What someone needs the software to do, in their words, before it becomes a screen or a rule.</span><span className="def-eg">“Two people must never book the same dress.”</span></span></button> into working software</h2>
            <ul className="logo-wall" aria-label="Technologies used in these projects">
              {wall.map((skill) => <li key={skill.name}><Image src={publicAsset(skill.icon!)} alt="" width={22} height={22} />{skill.name}</li>)}
            </ul>
            <p className="logo-note">the tools behind the work on this page</p>
          </section>

          <section className="wrap card about-section" id="about" aria-labelledby="about-title" data-reveal>
            <div className="about-layout">
              <div>
                <p className="eyebrow">About</p>
                <h2 id="about-title">I turn real workflows into clear digital systems.</h2>
              </div>
              <div className="about-copy">
                <p className="large-copy">I build responsive websites, management systems, and cross-platform products with close attention to usability, maintainability, and the business requirements behind each feature.</p>
                <p>My work sits between interface design and application logic: understanding what people need to do, then building the screens, rules, and feedback that help them do it reliably.</p>
                <p>I prefer practical decisions over unnecessary complexity. That means structuring reusable components, keeping domain rules out of presentation code, designing honest loading and error states, and documenting the limits of demo integrations.</p>
                <p>I’m comfortable moving between frontend implementation, server-side Laravel work, data modeling, testing, and deployment preparation. I also keep learning—especially where a project exposes a better pattern, a clearer workflow, or a new platform constraint.</p>
              </div>
            </div>
            <dl className="profile-summary">
              <div><dt>Location</dt><dd>{identity.location}</dd></div>
              <div><dt>Primary role</dt><dd>{identity.role}</dd></div>
              <div><dt>Availability</dt><dd>{identity.availability}</dd></div>
              <div><dt>Main stack</dt><dd>React, TypeScript, Next.js, Laravel, PostgreSQL, MySQL, Tailwind CSS</dd></div>
              <div><dt>Working focus</dt><dd>Responsive interfaces, business workflows, and maintainable application logic</dd></div>
            </dl>
          </section>

          <section className="wrap card feature-split" id="latest-work" aria-labelledby="latest-title" data-reveal>
            <div className="feature-copy">
              <p className="badge">Latest freelance project · {latest.experiencePeriod}</p>
              <h2 id="latest-title">{latest.name}, <em>dress rentals online</em></h2>
              <p className="live-line"><span className="live-dot" aria-hidden="true" />Live at joieofficial.com</p>
              <p>{latest.summary} I built it end to end; online ordering opens once the shop’s payment setup is complete.</p>
              <ul className="chips" aria-label="Technology stack">{latest.technologies.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="button-row">
                <a className="button button-primary" href={latestUrl} target="_blank" rel="noopener noreferrer">Visit joieofficial.com <ArrowUpRight aria-hidden="true" /></a>
                <a className="button button-soft" href="#projects">Project details <ArrowDownRight aria-hidden="true" /></a>
              </div>
            </div>
            <div className="feature-media">
              <Image src={latest.detailImage!.src} alt={latest.detailImage!.alt} fill sizes="(max-width: 960px) 100vw, 620px" />
            </div>
          </section>

          <section className="wrap card feedback-card" id="client-feedback" aria-labelledby="feedback-title" data-reveal>
            <p className="eyebrow">Client feedback</p>
            <h2 id="feedback-title">What my latest client <mark>said</mark></h2>
            <figure className="quote-card">
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote>
                <p lang="fil">Thank u so much po sir, dami ko chinat nung una about website, buti kayo napili ko. Natuwa ako lagi po ako nakakakuha update sa inyo, bilis din po natapos ng web. Reco ko po kayo soon sa mga mag-aask sakin. 🙏</p>
                <p className="quote-translation"><span>In English</span>Thank you so much, sir. I messaged a lot of people about a website at first, and I’m glad I chose you. I was happy that I always got updates from you, and the website was finished quickly too. I’ll recommend you to people who ask me.</p>
              </blockquote>
              <figcaption><span className="quote-av" aria-hidden="true">J</span><span><strong>Joie Official</strong>Dress rental client · Antipolo · name kept private</span></figcaption>
            </figure>
          </section>

          <section className="wrap projects-section" id="projects" aria-labelledby="projects-title">
            <div className="section-header" data-reveal>
              <h2 id="projects-title">Projects designed around the <mark>work people do</mark></h2>
              <p>Explore the interactive orbit or filter the collection. Each case study separates working behavior from production integrations that are not switched on yet.</p>
            </div>
            <div data-reveal>
              <PortfolioErrorBoundary><ProjectShowcase /></PortfolioErrorBoundary>
            </div>
          </section>

          <section className="wrap card steps-card" aria-labelledby="steps-title" data-reveal>
            <Image className="band" src={publicAsset('/project-images/joie-how.webp')} alt="Joie Official How to Rent page with a gallery of models wearing rental dresses" width={1440} height={900} />
            <h2 id="steps-title">How I take a feature<br /> to done, in 3 steps:</h2>
            <ol className="steps">
              <li><span className="dot">1</span><p><b>Understand.</b> Define the users, the problem, and what “working” means.</p></li>
              <li><span className="dot">2</span><p><b>Build.</b> Connect the interface, data, and rules in small, reviewable steps.</p></li>
              <li><span className="dot">3</span><p><b>Verify.</b> Check types, tests, and the real workflow, then document the limits.</p></li>
              <li className="steps-end"><span className="end-pill">Shipped</span></li>
            </ol>
          </section>

          <section className="wrap skills-section" id="skills" aria-labelledby="skills-title">
            <div className="section-header" data-reveal>
              <h2 id="skills-title">A stack grounded in <mark>shipped project work</mark></h2>
              <p>No percentage bars or inflated labels—just the tools and practices demonstrated in the repositories, build files, tests, and completed project workflows.</p>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-group" key={group.title} data-reveal>
                  <span className="skill-index">{index + 1}</span>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <TechnologyList skills={group.skills} />
                  <small>{group.evidence}</small>
                </article>
              ))}
            </div>
          </section>

          <section className="wrap card ai-section" id="ai-tools" aria-labelledby="ai-tools-title">
            <div className="section-header" data-reveal>
              <h2 id="ai-tools-title">AI coding agents, used with <mark>engineering judgment</mark></h2>
              <p>I use agents to move faster on planning, scaffolding, testing, and review, then verify the result myself. These are the tools I have worked with, with the repository trace where one exists.</p>
            </div>
            <AiTools />
          </section>

          <section className="wrap proof" aria-labelledby="proof-title">
            <div className="section-header">
              <h2 id="proof-title">Want proof?<br /> Open the live site.</h2>
            </div>
            <div className="tilt-stage" data-reveal>
              <SnapshotCard>
                <div className="tilt-frame">
                  <span className="tilt-top">Joie</span>
                  <span className="tilt-kicker">Freelance project snapshot</span>
                  <p className="tilt-name">{latest.name}</p>
                  <p>A dress-rental website with <b>date availability</b>, customer accounts, and an <b>owner dashboard</b>.</p>
                  <div className="tilt-foot">
                    <p><span>My role</span><b>Full-stack developer</b></p>
                    <p><span>Started</span><b>Dec 2026</b></p>
                    <p><span>Visit</span><b>joieofficial.com</b></p>
                  </div>
                </div>
              </SnapshotCard>
            </div>
            <p className="proof-action"><a className="button button-soft" href={latestUrl} target="_blank" rel="noopener noreferrer">Visit the live website <ArrowUpRight aria-hidden="true" /></a></p>
          </section>

          <section className="wrap contact-section" id="contact" aria-labelledby="contact-title">
            <div className="contact-layout" data-reveal>
              <div className="contact-copy">
                <p className="badge">{identity.availability}</p>
                <h2 id="contact-title">Let’s connect.</h2>
                <p>For web development roles, project conversations, or collaboration, email me directly or book a call. You can also find my work and professional updates through the links here.</p>
                <FlipClock />
                <p className="clock-note">My local time in {identity.location} (GMT+8)</p>
              </div>
              <nav className="contact-direct" aria-label="Contact links">
                <a href={`mailto:${identity.email}`}><Mail aria-hidden="true" /><span>Email<strong>{identity.email}</strong></span><ArrowUpRight className="contact-link-arrow" aria-hidden="true" /></a>
                <CalendlyLink><CalendarDays aria-hidden="true" /><span>Schedule a call<strong>Calendly</strong></span><ArrowUpRight className="contact-link-arrow" aria-hidden="true" /></CalendlyLink>
                <a href={identity.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness aria-hidden="true" /><span>Professional profile<strong>LinkedIn</strong></span><ArrowUpRight className="contact-link-arrow" aria-hidden="true" /></a>
                <a href={identity.github} target="_blank" rel="noreferrer"><Code2 aria-hidden="true" /><span>Projects and source code<strong>GitHub</strong></span><ArrowUpRight className="contact-link-arrow" aria-hidden="true" /></a>
                <a href={identity.facebook} target="_blank" rel="noreferrer"><UsersRound aria-hidden="true" /><span>Personal updates<strong>Facebook</strong></span><ArrowUpRight className="contact-link-arrow" aria-hidden="true" /></a>
                <a href={identity.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" /><span>Direct message<strong>WhatsApp</strong></span><ArrowUpRight className="contact-link-arrow" aria-hidden="true" /></a>
                <a href={identity.viber} target="_blank" rel="noopener noreferrer"><PhoneCall aria-hidden="true" /><span>Direct message<strong>Viber</strong></span><ArrowUpRight className="contact-link-arrow" aria-hidden="true" /></a>
                {identity.instagram && <a href={identity.instagram} target="_blank" rel="noopener noreferrer"><InstagramMark /><span>Social profile<strong>Instagram</strong></span><ArrowUpRight className="contact-link-arrow" aria-hidden="true" /></a>}
              </nav>
            </div>
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-lead">
            <p><span className="brand-mark" aria-hidden="true">EV</span>{identity.name}</p>
            <h2>Building reliable products for people and businesses.</h2>
            <p>{identity.extendedRole} · {identity.location}</p>
          </div>
          <div><span>Contact</span><a href={`mailto:${identity.email}`}>{identity.email}</a><CalendlyLink>Book a call ↗</CalendlyLink><a href={identity.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={identity.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={identity.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a><a href={identity.viber} target="_blank" rel="noopener noreferrer">Viber ↗</a>{identity.instagram && <a href={identity.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>}</div>
          <nav aria-label="Footer navigation"><span>Navigate</span>{navigation.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</nav>
          <div><span>Work and documents</span><a href={latestUrl} target="_blank" rel="noopener noreferrer">Joie Official website ↗</a><a href={identity.resume} download>Résumé <ArrowDownRight aria-hidden="true" /></a><a href="#home">Back to top ↑</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {identity.name}</span><span>Designed and developed with care in the Philippines.</span></div>
      </footer>

      <Dock />
    </>
  );
}
