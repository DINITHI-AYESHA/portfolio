import React, { useEffect, useState } from 'react';
import { Image } from 'react-native';
import PortfolioSections from './PortfolioSections';
import { profiles } from './content';

// This is the background-removed portrait from your original GitHub portfolio.
const portrait = require('./assets/portrait.png');

const roles = ['Business Analyst', 'Project Manager', 'Software Engineer'];

const navigation = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Projects', 'projects'],
  ['Certifications', 'certifications'],
  ['Volunteering', 'volunteering'],
  ['Contact', 'contact'],
];

function SocialIcon({ name }) {
  if (name === 'LinkedIn') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3" />
        <g fill="#0d1b2a">
          <circle cx="7" cy="8" r="1.5" />
          <path d="M5.7 10.4h2.6V18H5.7zM10.2 10.4h2.5v1.1
            c.6-.9 1.5-1.4 2.7-1.4 2.2 0 3.4 1.4 3.4 4V18h-2.6v-3.6
            c0-1.5-.5-2.1-1.6-2.1-1.2 0-1.8.8-1.8 2.2V18h-2.6z" />
        </g>
      </svg>
    );
  }

  if (name === 'Medium') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <ellipse cx="7" cy="12" rx="6.3" ry="6.6" />
        <ellipse cx="17" cy="12" rx="3.1" ry="6.2" />
        <ellipse cx="22.3" cy="12" rx="1.2" ry="5.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.55.1.75-.24.75-.53v-2.08
        c-3.08.67-3.73-1.31-3.73-1.31-.5-1.28-1.23-1.62-1.23-1.62
        -1-.68.07-.67.07-.67 1.11.08 1.7 1.14 1.7 1.14.98 1.69 2.58 1.2
        3.21.92.1-.72.38-1.2.7-1.48-2.46-.28-5.05-1.23-5.05-5.48
        0-1.21.43-2.2 1.14-2.97-.12-.28-.5-1.41.11-2.93 0 0 .93-.3
        3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14
        .61 1.52.23 2.65.11 2.93.71.77 1.14 1.76 1.14 2.97 0 4.26-2.59
        5.2-5.07 5.48.4.34.75 1.02.75 2.06v3.04c0 .29.2.64.76.53
        A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function RotatingRole() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;

    function update() {
      window.clearInterval(timer);
      if (!motion.matches) {
        timer = window.setInterval(() => {
          setIndex(current => (current + 1) % roles.length);
        }, 2800);
      }
    }

    update();
    motion.addEventListener('change', update);

    return () => {
      window.clearInterval(timer);
      motion.removeEventListener('change', update);
    };
  }, []);

  const word = roles[index];

  return (
    <p className="dh-role">
      <span>Aspiring</span>
      <strong key={word} className="dh-role-single">{word}</strong>
    </p>
  );
}

function Home() {
  const socials = [
    ['GitHub', profiles.github],
    ['LinkedIn', profiles.linkedin],
    ['Medium', profiles.medium],
  ];

  return (
    <section className="dh-hero" aria-labelledby="dh-name">
      <div className="dh-copy">
        <h1 id="dh-name">Dinithi Fernando</h1>
        <RotatingRole />

        <p className="dh-intro">
          I’m an <strong>Information Systems undergraduate</strong> at
          Sabaragamuwa University of Sri Lanka. On Emora, I led a five-person
          team, mapped the listener’s journey in Figma, and tested how the app
          requests music recommendations. That’s the kind of work I enjoy:
          understanding what someone needs, helping a team agree on what to
          build, and getting involved in the code.
        </p>

        <div className="dh-socials" aria-label="Social profiles">
          {socials.filter(([, url]) => url?.trim()).map(([name, url]) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noreferrer"
              title={name}
              aria-label={`Visit Dinithi on ${name}`}
            >
              <SocialIcon name={name} />
            </a>
          ))}
        </div>
      </div>

      <div className="dh-ring">
        <div className="dh-portrait">
          <Image
            source={portrait}
            accessibilityLabel="Dinithi Fernando"
            resizeMode="contain"
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    document.title = 'Dinithi Fernando | Portfolio';
  }, []);

  return (
    <div className="pf-site">
      <style>{styles}</style>

      <div className="pf-shell" id="home">
        <header className="dh-header">
          <nav aria-label="Main navigation">
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </nav>
        </header>

        <main>
          <Home />
          <PortfolioSections />
        </main>
      </div>
    </div>
  );
}

const styles = `
html, body, #root {
  margin: 0;
  min-height: 100%;
  background: #0d1b2a;
}

.pf-site, .pf-site * { box-sizing: border-box; }

.pf-site {
  --text: #edf2fa;
  --muted: #c0cddd;
  --accent: #79c4ff;
  --line: #304058;
  --panel: #122036;
  height: 100dvh;
  width: 100%;
  overflow: auto;
  scroll-behavior: smooth;
  background: #0d1b2a;
  color: var(--text);
  font: 16px/1.6 "Segoe UI", Arial, sans-serif;
}

.pf-shell {
  width: min(1180px, calc(100% - 64px));
  margin: auto;
}

.pf-site h1, .pf-site h2, .pf-site h3, .pf-site p { margin: 0; }
.pf-site button, .pf-site input, .pf-site textarea { font: inherit; }
.pf-site button { cursor: pointer; }
.pf-site :focus-visible { outline: 3px solid #8ccdff; outline-offset: 4px; }

.dh-header {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  min-height: 64px;
  border-bottom: 1px solid #293a4e;
}

.dh-header nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 6px 24px;
}

.dh-header a {
  color: #dbe5f1;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  padding: 7px 0;
}

.dh-header a:hover, .dh-header a:focus-visible { color: #72c1ff; }

.dh-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(240px, 1fr);
  align-items: center;
  gap: clamp(30px, 5vw, 80px);
  padding: clamp(40px, 5vw, 72px) 0;
}

.dh-copy { min-width: 0; }

.dh-copy h1 {
  color: #f0f1f4;
  font-size: clamp(48px, 5.7vw, 76px);
  line-height: 1.04;
  font-weight: 750;
  letter-spacing: -.045em;
}

.dh-role {
  padding-top: 4px;
  color: #e4eaf2;
  font-size: clamp(24px, 2.8vw, 38px);
  line-height: 1.25;
  font-weight: 700;
}

.dh-role-word {
  display: inline-block;
  position: relative;
  color: #0d1b2a;
  -webkit-text-stroke: 1px #67bdf7;
}

.dh-role-fill {
  position: absolute;
  left: 0;
  top: 0;
  overflow: hidden;
  width: 100%;
  color: #36d8fc;
  -webkit-text-stroke: 0;
  border-right: 2px solid #36d8fc;
  animation: dh-type 2.8s ease-in-out both;
}

@keyframes dh-type {
  0% { width: 0; }
  50%, 85% { width: 100%; }
  100% { width: 0; }
}

.dh-copy .dh-intro {
  margin-top: 16px;
  max-width: 650px;
  color: #d6dee8;
  font-size: clamp(15px, 1.3vw, 18px);
  line-height: 1.55;
}

.dh-socials { display: flex; flex-wrap: wrap; gap: 13px; margin-top: 23px; }

.dh-socials a {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border: 2px solid #427eff;
  border-radius: 50%;
  color: #6698ff;
  transition: color .18s, background .18s, transform .18s;
}

.dh-socials svg { width: 20px; height: 20px; }

.dh-socials a:hover, .dh-socials a:focus-visible {
  background: #316cf2;
  color: white;
  transform: translateY(-2px);
}

.dh-ring {
  position: relative;
  isolation: isolate;
  justify-self: end;
  width: min(100%, 420px);
  aspect-ratio: 1;
  padding: 4px;
  overflow: hidden;
  border-radius: 50%;
  background: #1f2c3a;
}

.dh-ring::before {
  content: "";
  position: absolute;
  inset: -25%;
  background: conic-gradient(
    transparent 0deg, #64b5f6 75deg, transparent 76deg 180deg,
    #64b5f6 255deg, transparent 256deg
  );
  animation: dh-spin 10s linear infinite;
}

@keyframes dh-spin { to { transform: rotate(360deg); } }

.dh-portrait {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 50%;
  background: #1f242d;
}

@media (max-width: 760px) {
  .pf-shell { width: calc(100% - 32px); }
  .dh-header { justify-content: center; min-height: 54px; padding: 6px 0; }
  .dh-header nav { justify-content: center; gap: 3px 15px; }
  .dh-header a { font-size: 13px; }
  .dh-hero {
    grid-template-columns: minmax(0, 1fr) minmax(145px, .65fr);
    gap: 20px;
    padding: 32px 0;
  }
}

@media (max-width: 540px) {
  .dh-hero { grid-template-columns: 1fr; gap: 24px; }
  .dh-ring { justify-self: center; width: min(65vw, 240px); }
  .dh-copy h1 { font-size: clamp(42px, 11vw, 58px); }
}

@media (prefers-reduced-motion: reduce) {
  .pf-site { scroll-behavior: auto; }
  .dh-ring::before, .dh-role-fill { animation: none; }
  .dh-role-fill { width: 100%; border: 0; }
  .dh-socials a { transition: none; }
}

/* Dinithi portfolio colour update */
html, body, #root {
  background: #08162f;
}

.pf-site {
  --panel: #102448;
  --line: #2c4268;
  background: linear-gradient(145deg, #102950 0%, #0b1d3c 42%, #08162f 100%);
  background-attachment: fixed;
}

.pf-site .dh-role-word {
  color: #102447;
}

.pf-site .ps-contact {
  background: #102448;
  border-color: #354f7b;
}

.pf-site .ps-form input,
.pf-site .ps-form textarea {
  color: #f5f8ff;
  background-color: #0a1831;
  border: 1px solid #526789;
  transition: background-color .18s ease, border-color .18s ease, box-shadow .18s ease;
}

.pf-site .ps-form input:focus,
.pf-site .ps-form textarea:focus {
  background-color: #193966;
  border-color: #86c9ff;
  outline: 2px solid #86c9ff;
  outline-offset: 2px;
  box-shadow: 0 0 0 5px rgba(86, 164, 255, .13);
}

.pf-site .ps-form label:focus-within {
  color: #a8d8ff;
}

@media (prefers-reduced-motion: reduce) {
  .pf-site .ps-form input,
  .pf-site .ps-form textarea { transition: none; }
}

/* Dinithi: solid navy page and single-layer role animation */
html, body, #root, .pf-site {
  background: #030A18;
}

.pf-site .dh-role {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: .26em;
  row-gap: 0;
  line-height: 1.3;
}

.pf-site .dh-role-single {
  position: static;
  display: inline-block;
  max-width: 100%;
  color: #49D9FA;
  font-weight: 700;
  animation: dh-role-appear .25s ease-out both;
}

@keyframes dh-role-appear {
  from { opacity: .45; }
  to { opacity: 1; }
}

.pf-site .dh-intro {
  color: #CAD5E8;
  max-width: 63ch;
  line-height: 1.65;
}

.pf-site .dh-intro strong {
  color: #F1F6FF;
  font-weight: 650;
}

@media (prefers-reduced-motion: reduce) {
  .pf-site .dh-role-single { animation: none; }
}
`;
