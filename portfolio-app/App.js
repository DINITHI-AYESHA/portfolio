import React, { useEffect, useState } from 'react';
import { Image } from 'react-native';
import { profiles } from './content';
import PortfolioSections from './PortfolioSections';

const portrait = require('./assets/portrait.png');
const roles = ['Developer', 'Designer', 'Learner', 'Creator'];

const navigation = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Projects', 'projects'],
  ['Certifications', 'certifications'],
  ['Volunteering', 'volunteering'],
  ['Contact', 'contact'],
];

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Dinithi Ayesha, home">
      <svg width="45" height="36" viewBox="0 0 54 42" aria-hidden="true">
        <path
          d="M3 6h11c9 0 15 6 15 15s-6 15-15 15H3l7-9h5
             c4 0 7-2 7-6s-3-6-7-6H3z"
          fill="#EAF4FF"
        />
        <path d="m24 36 15-30h4l10 30h-8l-5-16-8 16z" fill="#72B9FF" />
      </svg>
      <span>Portfolio</span>
    </a>
  );
}

function SocialIcon({ name }) {
  if (name === 'LinkedIn') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 3h18v18H3z" />
        <g fill="#112237">
          <circle cx="7.4" cy="8" r="1.4" />
          <path d="M6.2 10h2.5v7.8H6.2zM10.4 10h2.4v1.1c.6-.9 1.5-1.4 2.6-1.4
            2.1 0 3.2 1.4 3.2 3.8v4.3h-2.5v-4c0-1.2-.4-1.9-1.5-1.9s-1.7.8-1.7 2v3.9h-2.5z" />
        </g>
      </svg>
    );
  }

  if (name === 'Medium') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <ellipse cx="7" cy="12" rx="6.2" ry="6.5" />
        <ellipse cx="17" cy="12" rx="3" ry="6" />
        <ellipse cx="22.3" cy="12" rx="1.2" ry="5.4" />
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

function Home() {
  const [role, setRole] = useState(0);
  const [hasCV, setHasCV] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;

    function updateMotion() {
      window.clearInterval(timer);
      if (!motion.matches) {
        timer = window.setInterval(
          () => setRole(current => (current + 1) % roles.length),
          2500
        );
      }
    }

    updateMotion();
    motion.addEventListener('change', updateMotion);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener('change', updateMotion);
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function checkCV() {
      try {
        const response = await fetch('/dinithi-cv.pdf', {
          headers: { Range: 'bytes=0-4' },
          signal: controller.signal,
        });
        const bytes = new Uint8Array(await response.arrayBuffer());
        const signature = String.fromCharCode(...bytes.slice(0, 5));
        if (!controller.signal.aborted && response.ok && signature === '%PDF-') {
          setHasCV(true);
        }
      } catch {
        // The home section also works before the CV is added.
      }
    }

    checkCV();
    return () => controller.abort();
  }, []);

  const accounts = [
    ['GitHub', profiles.github],
    ['LinkedIn', profiles.linkedin],
    ['Medium', profiles.medium],
  ];

  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="hero-copy">
        <h1 id="home-title">Dinithi Ayesha</h1>
        <p className="hero-role">
          I’m a <strong key={role}>{roles[role]}.</strong>
        </p>
        <p className="hero-description">
          I’m an IT undergraduate with a passion for web development and creative
          design. I enjoy building user-friendly websites, exploring UI/UX, and
          sharing what I learn through content creation and blogging.
        </p>

        <div className="hero-actions">
          {hasCV ? (
            <a className="cv-button" href="/dinithi-cv.pdf" download>
              Download CV
            </a>
          ) : (
            <a className="cv-button" href="#contact">Contact me</a>
          )}

          {accounts.filter(([, url]) => url?.trim()).map(([name, url]) => (
            <a key={name} className="social-icon" href={url}
              target="_blank" rel="noreferrer"
              title={name} aria-label={`Visit my ${name} profile`}>
              <SocialIcon name={name} />
            </a>
          ))}
        </div>
      </div>

      <div className="portrait-ring">
        <div className="portrait-inner">
          <Image
            source={portrait}
            accessibilityLabel="Dinithi Ayesha"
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
    document.title = 'Dinithi Ayesha | Portfolio';
  }, []);

  return (
    <div className="pf-site">
      <style>{styles}</style>

      <div className="pf-shell" id="home">
        <header className="pf-header">
          <Brand />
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
html,body,#root { margin:0; min-height:100%; background:#0a1321; }
.pf-site,.pf-site * { box-sizing:border-box; }
.pf-site {
  --text:#f0f5ff; --muted:#bcc9dc; --accent:#86c4ff;
  --line:#304058; --panel:#122036;
  width:100%; height:100dvh; overflow:auto; scroll-behavior:smooth;
  color:var(--text); background:linear-gradient(145deg,#0d1b2a,#0a1321 48%);
  font:16px/1.6 "Segoe UI",Arial,sans-serif;
}
.pf-shell { width:min(1120px,calc(100% - 56px)); margin:auto; }
.pf-site h1,.pf-site h2,.pf-site h3,.pf-site p { margin:0; }
.pf-site button,.pf-site input,.pf-site textarea { font:inherit; }
.pf-site button { cursor:pointer; }
.pf-site a { color:inherit; }
.pf-site :focus-visible { outline:3px solid #93caff; outline-offset:4px; }
.pf-header {
  min-height:74px; display:flex; align-items:center; justify-content:space-between;
  gap:24px; border-bottom:1px solid var(--line);
}
.brand { display:inline-flex; align-items:center; gap:9px; text-decoration:none; }
.brand span { font-weight:650; font-size:17px; letter-spacing:-.5px; }
.pf-header nav { display:flex; flex-wrap:wrap; justify-content:flex-end; gap:7px 20px; }
.pf-header nav a { text-decoration:none; color:#d2ddee; font-size:14px; }
.pf-header nav a:hover { color:var(--accent); }
.home-hero {
  display:grid; grid-template-columns:minmax(0,1.35fr) minmax(220px,.7fr);
  align-items:center; gap:clamp(24px,6vw,72px); padding:clamp(40px,6vw,78px) 0;
}
.hero-copy h1 { font-size:clamp(46px,5.8vw,74px); line-height:1.05; letter-spacing:-.055em; }
.hero-role { padding-top:10px; font-size:clamp(22px,2.5vw,32px); font-weight:600; }
.hero-role strong { color:#73bcff; animation:pf-role .3s ease-out; }
@keyframes pf-role { from {opacity:.3} to {opacity:1} }
.hero-description { max-width:590px; padding-top:13px; color:var(--muted); }
.hero-actions { display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-top:22px; }
.pf-site .cv-button {
  display:inline-flex; align-items:center; min-height:42px; padding:8px 21px;
  border-radius:24px; background:#78bcff; color:#081827; font-weight:700; text-decoration:none;
}
.social-icon { width:41px; height:41px; display:grid; place-items:center;
  border:1px solid #47749a; border-radius:50%; }
.social-icon svg { width:20px; height:20px; }
.social-icon:hover { background:#203957; }
.portrait-ring {
  width:100%; max-width:320px; aspect-ratio:1; justify-self:center; padding:4px;
  border-radius:50%; background:conic-gradient(from 40deg,#68beff,#223752 25%,#263b58 50%,#9cd6ff 72%,#325d87);
}
.portrait-inner { width:100%; height:100%; border-radius:50%; overflow:hidden;
  background:radial-gradient(ellipse at bottom,#284363,#102133 74%); }
@media(max-width:720px) {
  .pf-shell { width:calc(100% - 32px); }
  .pf-header { align-items:flex-start; padding:15px 0; }
  .brand span { display:none; }
  .pf-header nav { gap:5px 12px; }
  .pf-header nav a { font-size:12px; }
  .home-hero { grid-template-columns:minmax(0,1fr) minmax(125px,.55fr); gap:18px; }
}
@media(max-width:520px) {
  .home-hero { grid-template-columns:1fr; padding:32px 0; }
  .portrait-ring { width:180px; justify-self:start; }
}
@media(prefers-reduced-motion:reduce) {
  .pf-site { scroll-behavior:auto; }
  .hero-role strong { animation:none; }
}
`;