import {
  achievement,
  activities,
  certifications,
  contact,
  education,
  projects,
  skills,
} from '../data/content';
import {
  siC,
  siCplusplus,
  siCss,
  siDocker,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  type SimpleIcon,
} from 'simple-icons';

const SKILL_ICONS: Record<string, SimpleIcon> = {
  C: siC,
  'C++': siCplusplus,
  Python: siPython,
  Java: siOpenjdk,
  JavaScript: siJavascript,
  HTML: siHtml5,
  CSS: siCss,
  'React.js': siReact,
  'Node.js': siNodedotjs,
  'Express.js': siExpress,
  TypeScript: siTypescript,
  'Tailwind CSS': siTailwindcss,
  Vite: siVite,
  MySQL: siMysql,
  MongoDB: siMongodb,
  PostgreSQL: siPostgresql,
  Git: siGit,
  GitHub: siGithub,
  Docker: siDocker,
  Vercel: siVercel,
  Figma: siFigma,
};

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className={`section-heading${index ? '' : ' section-heading-no-index'}`}>
      {index && <span className="section-index">{index}</span>}
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
    </div>
  );
}

function SkillLogo({ name }: { name: string }) {
  const icon = SKILL_ICONS[name];
  const monograms: Record<string, string> = {
    'Agentic AI': 'AI',
    'REST APIs': 'API',
    'Data Structures & Algorithms': 'DSA',
    'Software Engineering': 'SE',
  };
  const monogram = monograms[name] ?? name;
  return (
    <div className="skill-logo">
      <span className={`skill-logo-mark${icon ? '' : ' skill-logo-generic'}`}>
        {icon ? (
          <svg viewBox="0 0 24 24" role="img" aria-label={`${icon.title} logo`}>
            <path d={icon.path} fill={`#${icon.hex}`} />
          </svg>
        ) : (
          <span aria-hidden="true">{monogram}</span>
        )}
      </span>
      <span className="skill-logo-name">{name}</span>
    </div>
  );
}

function ProjectArtwork({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="artwork marine-art" aria-hidden="true">
        <div className="marine-sun" />
        <div className="marine-orbit orbit-one" />
        <div className="marine-orbit orbit-two" />
        <div className="marine-globe">
          <span />
          <span />
          <span />
        </div>
        <div className="map-label label-one">18° 55' N</div>
        <div className="map-label label-two">BAY OF BENGAL</div>
        <div className="map-crosshair">+</div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="artwork sleep-art" aria-hidden="true">
        <img src="/sleepsense.png" alt="" />
      </div>
    );
  }

  return (
    <div className="artwork rag-art" aria-hidden="true">
      <div className="rag-grid" />
      <div className="rag-doc doc-back"><i /><i /><i /></div>
      <div className="rag-doc doc-mid"><i /><i /><i /><i /></div>
      <div className="rag-doc doc-front">
        <span className="doc-tag">RETRIEVAL</span>
        <i /><i /><i />
        <div className="doc-match"><span>match score</span><b>0.94</b></div>
      </div>
      <div className="rag-node node-a" />
      <div className="rag-node node-b" />
    </div>
  );
}

function AchievementsSection() {
  return (
    <section className="recognition-section section-wrap" id="achievements">
      <SectionHeading index="03" eyebrow="MOMENTS THAT MATTER" title="Achievements." />
      <article className="achievement-card">
        <div className="trophy-scene" aria-hidden="true">
          <span className="trophy-glow" />
          <svg className="trophy-illustration" viewBox="0 0 120 140" fill="none">
            <defs>
              <linearGradient id="trophyGold" x1="22" y1="5" x2="100" y2="123" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFF0BF" />
                <stop offset=".36" stopColor="#E5BC70" />
                <stop offset=".72" stopColor="#B97D43" />
                <stop offset="1" stopColor="#F2D99A" />
              </linearGradient>
              <linearGradient id="trophyShade" x1="36" y1="80" x2="84" y2="119" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F0D99F" />
                <stop offset="1" stopColor="#A96E3E" />
              </linearGradient>
            </defs>
            <path d="M31 15h58v18c0 25-12 41-29 45-17-4-29-20-29-45V15Z" fill="url(#trophyGold)" stroke="#FFE9B7" strokeWidth="1.5" />
            <path d="M31 24H15v10c0 19 10 29 25 30M89 24h16v10c0 19-10 29-25 30" stroke="url(#trophyGold)" strokeWidth="7" strokeLinecap="round" />
            <path d="M52 78v19H40v10h40V97H68V78" fill="url(#trophyShade)" />
            <path d="M34 108h52l8 11H26l8-11Z" fill="url(#trophyGold)" stroke="#F7DFA5" />
            <path d="m60 29 4.1 8.4 9.3 1.4-6.7 6.5 1.6 9.2-8.3-4.4-8.3 4.4 1.6-9.2-6.7-6.5 9.3-1.4L60 29Z" fill="#fff4d1" />
            <path d="M39 19v24" stroke="#FFF8E2" strokeOpacity=".8" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="trophy-plinth">1<sup>ST</sup></span>
        </div>
        <div className="achievement-copy">
          <p className="eyebrow">CSI · VNR VJIET · {achievement.year}</p>
          <h3>{achievement.title}</h3>
          <p>{achievement.detail}</p>
        </div>
        <span className="achievement-star" aria-hidden="true">✳</span>
      </article>
    </section>
  );
}

function CertificationsSection() {
  return (
    <section className="certifications-section section-wrap" id="certifications">
      <SectionHeading index="04" eyebrow="CONTINUING TO LEARN" title="Certifications." />
      <div className="certifications">
        {certifications.map((certification) => (
          <article className="credential" key={certification.name}>
            <span className="credential-mark">↗</span>
            <div><h4>{certification.name}</h4><p>{certification.issuer}</p></div>
            <span className="credential-date">{certification.period}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className="education-section section-wrap" id="education">
      <SectionHeading index="05" eyebrow="THE FOUNDATION" title="Where I studied." />
      <div className="education-list">
        {education.map((entry, index) => (
          <article className="education-item" key={entry.institution}>
            <span className="education-index">0{index + 1}</span>
            <div className="education-main">
              <h3>{entry.institution}</h3>
              <p>{entry.program}</p>
            </div>
            <span className="education-period">{entry.period}</span>
            <span className="education-score">{index === 0 ? 'CGPA ' : 'SCORE '}{entry.score}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function CommunitySection() {
  return (
    <section className="community-section section-wrap" id="community">
      <SectionHeading index="06" eyebrow="BEYOND THE SCREEN" title="Good work is a team sport." />
      <article className="community-card">
        <span className="community-asterisk" aria-hidden="true">✳</span>
        {activities.map((activity) => <p className="activity-copy" key={activity}>{activity}</p>)}
      </article>
    </section>
  );
}

export default function IndexView() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <main id="main-content">
        <section className="landing-hero" id="top" aria-label="Introduction">
          <video
            className="landing-video"
            autoPlay={!prefersReducedMotion}
            controls={prefersReducedMotion}
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden={!prefersReducedMotion}
            aria-label="Coding at night"
          >
            <source src="/coding.mp4" type="video/mp4" />
          </video>
          <div className="landing-shade" aria-hidden="true" />
          <div className="video-note" aria-label="Discipline greater than motivation">
            <span>Discipline</span>
            <span aria-hidden="true">&gt;</span>
            <span>Motivation</span>
          </div>
          <div className="video-watermark-cover" aria-hidden="true" />
          <header className="landing-header">
            <a className="wordmark" href="#top" aria-label="Rochita Gude, home">
              <span className="wordmark-icon">R<span>.</span></span>
              <span>ROCHITA GUDE</span>
            </a>
            <nav className="landing-nav" aria-label="Main navigation">
              <a href="#projects">Work</a>
              <a href="#skills">Skills</a>
              <a href="#achievements">Achievements</a>
              <a href="#certifications">Certifications</a>
              <a href="#education">Education</a>
            </nav>
            <a className="landing-contact" href="#contact">Get in touch <Arrow diagonal /></a>
          </header>
          <div className="landing-content">
            <div className="landing-copy">
              <h1>Rochita<br /><em>Gude.</em></h1>
              <p>Student, developer, and lifelong learner based in Hyderabad, India.</p>
              <a className="button button-light" href="#projects">Explore my work <Arrow /></a>
            </div>
          </div>
          <a className="landing-scroll" href="#projects">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <SectionHeading
            eyebrow="SELECTED WORK · 2025—26"
            title="Ideas, made tangible."
            description="A few projects where data meets real-world questions."
          />
          <div className="project-list">
            {projects.map((project, index) => (
              <article className={`project-card project-card-${index + 1}`} key={project.title}>
                <div className="project-art-frame">
                  <ProjectArtwork index={index} />
                </div>
                <div className="project-copy">
                  <div className="project-meta"><span>{project.subtitle}</span><span>{project.year}</span></div>
                  <h3>{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <p className="project-proof"><span>↳</span> {project.proof}</p>
                  <div className="tag-list">{project.tech.map((technology) => <span key={technology}>{technology}</span>)}</div>
                  <a className="project-link" href={project.repo} target="_blank" rel="noreferrer">
                    View on GitHub <Arrow diagonal />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <SectionHeading
            eyebrow="MY TOOLKIT"
            title="Fluent in the building blocks."
            description="Technologies and fundamentals I reach for to take an idea from rough sketch to real-world use."
          />
          <div className="skills-grid">
            {skills.map(({ category, items }, index) => (
              <article className={`skill-card skill-card-${index + 1}`} key={category}>
                <div className="skill-card-heading">
                  <h3>{category}</h3>
                </div>
                <div className="skill-logo-grid">
                  {items.map((name) => <SkillLogo key={name} name={name} />)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <AchievementsSection />
        <CertificationsSection />
        <EducationSection />
        <CommunitySection />

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-orbit contact-orbit-one" />
            <div className="contact-orbit contact-orbit-two" />
            <div className="contact-orb" />
            <div className="contact-content">
              <p className="eyebrow">HAVE A GOOD QUESTION OR A BIG IDEA?</p>
              <h2>Let’s make<br /><em>something</em> matter.</h2>
              <a className="button button-light" href={`mailto:${contact.email}`}>
                Start a conversation <Arrow diagonal />
              </a>
              <div className="contact-details">
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <a href={`tel:${contact.phone.replace(/-/g, '')}`}>{contact.phone}</a>
              </div>
            </div>
          </div>
          <footer className="site-footer">
            <a className="footer-name" href="#top">ROCHITA GUDE <span>© 2026</span></a>
            <div className="footer-links">
              <a href={contact.github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
              <a href={contact.resume} download>Resume <Arrow diagonal /></a>
            </div>
            <a className="back-top" href="#top">BACK TO TOP ↑</a>
          </footer>
        </section>
      </main>
    </div>
  );
}
