import React, { useCallback, useState } from 'react';
import { BiLogoLinkedinSquare } from 'react-icons/bi';
import { FaStrava } from 'react-icons/fa';
import { HiOutlineMail, HiArrowDown } from 'react-icons/hi';
import Work from './components/Work';
import Tube from './components/Tube';
import Scene from './components/Scene';
import PixelText from './components/PixelText';
import Boot, { alreadyBooted } from './components/Boot';
import { EMAIL, HERO, LINKEDIN, RESUME_URL, STRAVA } from './profile';

const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('hello from alexanderlehnbom.com')}`;

function App() {
  const [booted, setBooted] = useState(alreadyBooted);
  const handleBooted = useCallback(() => setBooted(true), []);

  return (
    <Tube>
      <div className="stage" id="top">
        <Scene />

        <div className="overlay">
          <header className="bar">
            <span className="wordmark">
              <span className="wordmark-1up" aria-hidden="true">
                1UP
              </span>{' '}
              alexander lehnbom
            </span>
            <nav className="bar-links">
              <a href={STRAVA} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="Strava">
                <FaStrava />
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link"
                aria-label="LinkedIn"
              >
                <BiLogoLinkedinSquare />
              </a>
              <a className="ghost-button" href={MAILTO}>
                <HiOutlineMail />
                <span>contact</span>
              </a>
            </nav>
          </header>

          <section className="hero" aria-labelledby="hero-title">
            <h1 id="hero-title">
              <PixelText>{HERO.role}</PixelText>
            </h1>
            <p className="hero-pitch">{HERO.pitch}</p>
            <div className="hero-actions">
              <a className="pixel-button pixel-button-hot" href="#work">
                <span className="blink-caret" aria-hidden="true">
                  ▶
                </span>{' '}
                See my work <HiArrowDown />
              </a>
              {RESUME_URL && (
                <a className="pixel-button" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                  Résumé
                </a>
              )}
            </div>
          </section>
        </div>

        {!booted && <Boot onDone={handleBooted} />}
      </div>
      <Work />
    </Tube>
  );
}

export default App;
