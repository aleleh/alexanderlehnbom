import React from 'react';
import { BiLogoLinkedinSquare } from 'react-icons/bi';
import { FaGithub } from 'react-icons/fa';
import { HiOutlineMail, HiArrowRight, HiOutlineDocumentText } from 'react-icons/hi';
import {
  ABOUT,
  BUILDS,
  EDUCATION,
  EMAIL,
  EXPERIENCE,
  FEATURED,
  GITHUB,
  LINKEDIN,
  PROJECTS,
  RESUME_URL,
  SKILLS,
  STATS,
} from '../profile';
import { MENU, channelById, pad } from '../channels';
import PixelIcon from './PixelIcon';
import PixelText from './PixelText';
import { useTV } from './Tube';

const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('hello from alexanderlehnbom.com')}`;

const Chips = ({ items }) => (
  <ul className="chips">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

// A window on the TV: a title bar with the section name and its channel.
const Win = ({ id, title, tone = 'light', className = '', children }) => {
  const c = channelById(id);
  return (
    <section id={id} className={`win win-${tone} ${className}`} aria-labelledby={`${id}-title`}>
      <header className="win-bar">
        <span className="win-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <h2 id={`${id}-title`}>{title}</h2>
        {c && <span className="win-ch">CH {pad(c.ch)}</span>}
      </header>
      <div className="win-body">{children}</div>
    </section>
  );
};

// The main menu: big pixel icons, like a console's home screen.
const Menu = () => {
  const { tune } = useTV();
  return (
    <nav className="menu win win-light" aria-label="Sections">
      <header className="win-bar">
        <span className="win-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <h2>Main menu</h2>
        <span className="win-ch">select</span>
      </header>
      <ul className="menu-grid">
        {MENU.map((m) => (
          <li key={m.id}>
            {m.href ? (
              <a className={`tile tile-${m.color}`} href={m.href} target="_blank" rel="noopener noreferrer">
                <PixelIcon name={m.icon} />
                <span className="tile-label">{m.label}</span>
              </a>
            ) : (
              <a
                className={`tile tile-${m.color}`}
                href={`#${m.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  tune(m.id);
                }}
              >
                <PixelIcon name={m.icon} />
                <span className="tile-label">{m.label}</span>
              </a>
            )}
          </li>
        ))}
      </ul>
      <p className="menu-help">
        <span className="hide-coarse">Press 1–8 to change channel · </span>everything is also just a scroll away
      </p>
    </nav>
  );
};

// Headline numbers, as a high-score table.
const HighScores = () => (
  <section className="scores win win-dark" aria-labelledby="scores-title">
    <header className="win-bar">
      <span className="win-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <h2 id="scores-title">High scores</h2>
      <PixelIcon name="trophy" className="pixel-icon win-icon" />
    </header>
    <ol className="score-list">
      {STATS.map((st, i) => (
        <li key={st.value}>
          <span className="score-rank">{i + 1}.</span>
          <span className="score-value">
            <PixelText>{st.value}</PixelText>
          </span>
          <span className="score-label">{st.label}</span>
        </li>
      ))}
    </ol>
  </section>
);

// Everything below the globe: the part a recruiter actually reads.
const Work = () => {
  const { tune } = useTV();
  return (
    <main id="work" className="work">
      <div className="menu-row">
        <Menu />
        {STATS.length > 0 && <HighScores />}
      </div>

      <Win id="about" title="About · Player 1">
        <div className="about">
          <figure className="about-photo">
            <img src={ABOUT.photo} alt={ABOUT.photoAlt} loading="lazy" />
            <figcaption>
              <span>P1 · ALEX</span>
              <span className="hp" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </figcaption>
          </figure>
          <div>
            {ABOUT.paragraphs.map((p) => (
              <p key={p} className="about-text">
                {p}
              </p>
            ))}
            <p className="about-meta">
              {ABOUT.location}
              {ABOUT.openTo && <> · {ABOUT.openTo}</>}
            </p>
          </div>
        </div>
      </Win>

      {BUILDS.length > 0 && (
        <Win id="builds" title="What I’ve built at Shakepay">
          <div className="builds">
            {BUILDS.map((b, i) => (
              <article key={b.title} className="build">
                <span className="build-slot" aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <h3>{b.title}</h3>
                <p>{b.detail}</p>
                <Chips items={b.stack} />
              </article>
            ))}
          </div>
        </Win>
      )}

      <Win id="side-quest" title="Side quest" tone="dark" className="featured">
        <h3>{FEATURED.title}</h3>
        <p className="featured-summary">{FEATURED.summary}</p>
        <ul className="featured-points">
          {FEATURED.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <Chips items={FEATURED.stack} />
        <div className="featured-links">
          <a
            href="#top"
            className="pixel-button"
            onClick={(e) => {
              e.preventDefault();
              tune('top');
            }}
          >
            ▶ Play it (back to the globe)
          </a>
          {FEATURED.links.map((l) => (
            <a key={l.href} href={l.href} className="text-link" target="_blank" rel="noopener noreferrer">
              {l.label} <HiArrowRight />
            </a>
          ))}
        </div>
      </Win>

      <div className="two-col">
        {EXPERIENCE.length > 0 && (
          <Win id="experience" title="Experience">
            <ol className="timeline">
              {EXPERIENCE.map((e, i) => (
                <li key={`${e.role}-${e.org}-${e.when}`}>
                  <span className="lvl" aria-hidden="true">
                    LV{EXPERIENCE.length - i}
                  </span>
                  <div className="timeline-head">
                    <span className="timeline-role">
                      {e.role}
                      <span className="timeline-org">
                        {e.org}
                        {e.where && <> · {e.where}</>}
                      </span>
                    </span>
                    <span className="timeline-when">{e.when}</span>
                  </div>
                  <p>{e.detail}</p>
                </li>
              ))}
            </ol>
          </Win>
        )}

        {SKILLS.length > 0 && (
          <Win id="skills" title="Skills">
            {SKILLS.map((g) => (
              <div key={g.group} className="skill-group">
                <h3>
                  <PixelText>{g.group}</PixelText>
                </h3>
                <Chips items={g.items} />
              </div>
            ))}
            {EDUCATION.length > 0 && (
              <div className="skill-group education">
                <h3>Education</h3>
                <ul>
                  {EDUCATION.map((ed) => (
                    <li key={ed.what + ed.where}>
                      {ed.what} <span>· {ed.where}, {ed.when}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Win>
        )}
      </div>

      {PROJECTS.length > 0 && (
        <Win id="projects" title="Earlier web projects">
          <div className="projects">
            {PROJECTS.map((p) => (
              <a key={p.title} className="project" href={p.href} target="_blank" rel="noopener noreferrer">
                <span className="project-label" aria-hidden="true" />
                <span className="project-title">
                  {p.title} <HiArrowRight />
                </span>
                <span className="project-desc">{p.description}</span>
                <Chips items={p.stack} />
              </a>
            ))}
          </div>
        </Win>
      )}

      <section id="contact" className="cta" aria-labelledby="cta-title">
        <p className="continue" aria-hidden="true">
          CONTINUE?
        </p>
        <h2 id="cta-title">Let’s work together.</h2>
        <p>Email is the fastest way to reach me.</p>
        <div className="cta-actions">
          <a className="pixel-button pixel-button-hot" href={MAILTO}>
            <HiOutlineMail /> {EMAIL}
          </a>
          <a className="pixel-button" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            <BiLogoLinkedinSquare /> LinkedIn
          </a>
          <a className="pixel-button" href={GITHUB} target="_blank" rel="noopener noreferrer">
            <FaGithub /> GitHub
          </a>
          {RESUME_URL && (
            <a className="pixel-button" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
              <HiOutlineDocumentText /> Résumé
            </a>
          )}
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} ALEXANDER LEHNBOM · THANKS FOR PLAYING
      </footer>
    </main>
  );
};

export default Work;
