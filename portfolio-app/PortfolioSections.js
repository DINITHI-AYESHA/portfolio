import React, { useRef, useState } from 'react';
import { projects } from './content';

const EMAIL = 'dinithia962@gmail.com';
const CONTACT_ENDPOINT = process.env.EXPO_PUBLIC_CONTACT_ENDPOINT || '';

const certificates = [
  ['Business Analytics Foundations', 'LinkedIn Learning', 'business-analytics-foundations'],
  ['Atlassian Agile Project Management Professional Certificate', 'LinkedIn Learning', 'agile-project-management'],
  ['Python for Beginners', 'University of Moratuwa', 'python-for-beginners'],
  ['Agentic AI for Business Analysis', 'LinkedIn Learning', 'agentic-ai-business-analysis'],
  ['Introduction to Artificial Intelligence', 'LinkedIn Learning', 'introduction-to-ai'],
  ['Explore Emerging Tech', 'IBM SkillsBuild', 'ibm-emerging-technologies'],
  ['Data Analytics Essentials', 'Cisco', 'cisco-data-analytics'],
];

const projectDetails = {
  Emora: {
    category: 'Group project · Android · 2026',
    description:
      'I led a five-member Agile team building an emotion-based music app. I mapped the user journey from a facial photo to a playlist, designed recommendation flows in Figma, and validated YouTube API responses in Postman.',
    stack: ['Flutter', 'Flask', 'Firebase', 'Figma', 'Postman'],
  },
  Veloce: {
    category: 'Individual project · BI · In progress',
    description:
      'I designed a three-page Power BI dashboard to investigate carrier SLA compliance and fulfillment risks across 100,000+ Olist orders. I built a star schema and used Excel and Power Query to validate records and standardize timestamps.',
    stack: ['Power BI', 'Power Query', 'DAX', 'Excel', 'Trello'],
  },
  AcaScope: {
    category: 'Individual project · Analytics · In progress',
    description:
      'I used Python and Pandas to analyze grades, pass rates and failure rates. I defined early-risk criteria and educator access rules. Interactive dashboards and academic outcome predictions are planned features.',
    stack: ['Python', 'Pandas', 'Flask', 'Plotly', 'Scikit-learn'],
  },
  'Jay Fit Zone': {
    category: 'Group project · Gym management · In progress',
    description:
      'I led the project team, implemented JWT authentication and role-based access in FastAPI, and integrated a visitor chatbot using Cloudflare Workers AI. I also designed the PostgreSQL schema for sessions and chat history.',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'JWT', 'Cloudflare Workers AI'],
  },
};

const volunteering = [
  {
    title: 'SDG 6 Initiative',
    role: 'Team member',
    organization: 'Rotaract Club of Sabaragamuwa University of Sri Lanka',
    detail: 'Contributed to community activities and awareness programmes on clean water, sanitation and hygiene.',
    mark: '06',
    tint: '#89D7DE',
  },
  {
    title: 'PearlHack 3.0',
    role: 'Secretary team member',
    organization: 'WIE Student Branch, Sabaragamuwa University of Sri Lanka',
    detail: 'Helped the organizing team coordinate activities, communicate with participants and support event-day operations.',
    mark: 'PH',
    tint: '#BAAEFF',
  },
  {
    title: 'NextGen 1.0',
    role: 'Finance team member',
    organization: 'IEEE Computer Society, Sabaragamuwa University of Sri Lanka',
    detail: 'Served on the finance team for the society’s NextGen 1.0 initiative.',
    mark: 'NG',
    tint: '#93BAFF',
  },
];

function Section({ id, title, children }) {
  return (
    <section id={id} className="ps-section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

function ProjectArt({ type }) {
  const art = {
    wave: [12, 24, 38, 21, 49, 33, 18, 29, 41, 15].map((h, i) => (
      <path key={i} d={`M${8 + i * 10} ${28 - h / 2}v${h}`}
        stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    )),
    bars: [13, 22, 18, 31, 39, 49].map((h, i) => (
      <rect key={i} x={5 + i * 16} y={52 - h} width="9" height={h}
        rx="2" fill="currentColor" opacity={0.45 + i * 0.1} />
    )),
    route: (
      <g fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M8 44h28q10 0 10-10v-9q0-10 10-10h38" strokeDasharray="5 4" />
        <circle cx="8" cy="44" r="4" fill="currentColor" />
        <circle cx="96" cy="15" r="6" />
      </g>
    ),
    pulse: (
      <path d="M2 33h23l9-12 10 24 12-37 11 30 9-12h23"
        fill="none" stroke="currentColor" strokeWidth="3"
        strokeLinejoin="round" strokeLinecap="round" />
    ),
  };

  return (
    <svg className="ps-art" viewBox="0 0 106 56" aria-hidden="true">
      {art[type]}
    </svg>
  );
}

function ProjectCard({ item }) {
  const [failed, setFailed] = useState(false);
  const detail = projectDetails[item.name] || item;
  const stack = Array.isArray(detail.stack)
    ? detail.stack
    : String(detail.stack || '').split('·').map(value => value.trim()).filter(Boolean);

  return (
    <article className="ps-project" style={{ '--tint': item.accent || '#A8BCFF' }}>
      <div className="ps-project-top" style={{ backgroundColor: item.panel || '#1B2943' }}>
        <div className="ps-project-id">
          <div className="ps-project-logo">
            {item.logo && !failed ? (
              <img src={item.logo} alt="" onError={() => setFailed(true)} />
            ) : item.mark}
          </div>
          <h3>{item.name}</h3>
        </div>
        <ProjectArt type={item.motif} />
      </div>

      <div className="ps-project-body">
        <span className="ps-category">{detail.category}</span>
        <p>{detail.description}</p>
        <div className="ps-tags">
          {stack.map(tech => <span key={tech}>{tech}</span>)}
        </div>
        <a href={item.github} target="_blank" rel="noreferrer"
          aria-label={`View ${item.name} on GitHub`}>
          GitHub repository ↗
        </a>
      </div>
    </article>
  );
}

function CertificateImage({ title, file }) {
  const [failed, setFailed] = useState(false);
  const src = `/certificates/${file}.jpg`;

  if (failed) {
    return (
      <div className="ps-missing">
        <strong>{title}</strong>
        <span>Certificate preview unavailable</span>
      </div>
    );
  }

  return (
    <a className="ps-cert-image-link" href={src} target="_blank" rel="noreferrer"
      aria-label={`Open full-size ${title} certificate`}>
      <img src={src} alt={`${title} certificate`} onError={() => setFailed(true)} />
    </a>
  );
}

function CertificateGallery() {
  const [index, setIndex] = useState(0);
  const touch = useRef(null);
  const [title, issuer, file] = certificates[index];

  function move(delta) {
    setIndex(current => (current + delta + certificates.length) % certificates.length);
  }

  return (
    <div className="ps-gallery" role="region" aria-label="Certificate gallery"
      tabIndex={0}
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          move(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      onTouchStart={event => {
        const point = event.touches[0];
        touch.current = [point.clientX, point.clientY];
      }}
      onTouchEnd={event => {
        if (!touch.current) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - touch.current[0];
        const dy = point.clientY - touch.current[1];
        touch.current = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
          move(dx < 0 ? 1 : -1);
        }
      }}>
      <div className="ps-cert-stage">
        <CertificateImage key={file} title={title} file={file} />
      </div>

      <div className="ps-cert-footer">
        <div aria-live="polite">
          <span className="ps-category">{issuer}</span>
          <h3>{title}</h3>
          {file === 'cisco-data-analytics' && (
            <a className="ps-pdf" href="/certificates/cisco-data-analytics.pdf"
              target="_blank" rel="noreferrer">Open original PDF ↗</a>
          )}
        </div>

        <div className="ps-arrows">
          <button type="button" aria-label="Previous certificate"
            onClick={() => move(-1)}>‹</button>
          <span>{index + 1} / {certificates.length}</span>
          <button type="button" aria-label="Next certificate"
            onClick={() => move(1)}>›</button>
        </div>
      </div>
    </div>
  );
}

function ContactForm() {
  const [feedback, setFeedback] = useState('');
  const [sending, setSending] = useState(false);
  const pending = useRef(false);

  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !email || !message) {
      setFeedback('Please enter your name, email and message.');
      return;
    }

    const subject = `Portfolio enquiry from ${name}`;

    if (!CONTACT_ENDPOINT) {
      const body = `${message}\n\n${name}\n${email}`;
      window.location.href =
        `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setFeedback('Send the draft from your email app, or use my email address above.');
      return;
    }

    pending.current = true;
    setSending(true);
    setFeedback('');

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, _subject: subject }),
      });

      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      setFeedback('Thank you. Your message was submitted.');
    } catch {
      setFeedback('Your message could not be submitted. Please try again or email me directly.');
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  return (
    <form className="ps-form" onSubmit={submit}>
      <div className="ps-fields">
        <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Your email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>

      <label>Message<textarea name="message" rows={3} required maxLength={5000} /></label>

      <button type="submit" disabled={sending}>
        {sending ? 'Sending…' : 'Get in touch ↗'}
      </button>

      {!CONTACT_ENDPOINT && <small>Opens a draft in your email app.</small>}
      <div role="status">{feedback}</div>
    </form>
  );
}

export default function PortfolioSections() {
  return (
    <div className="ps">
      <style>{styles}</style>

      <Section id="about" title="About me">
        <p className="ps-bio">
          I’m Dinithi Fernando, an Information Systems undergraduate at
          Sabaragamuwa University of Sri Lanka. I enjoy turning a stakeholder’s
          question into something a team can use, whether that’s a clear user
          story, a wireframe or a dashboard. My work across Veloce, AcaScope,
          Emora and Jay Fit Zone brings together business analysis, data
          analytics and hands-on software development.
        </p>
      </Section>

      <Section id="projects" title="Selected projects">
        <div className="ps-project-grid">
          {projects.map(item => <ProjectCard key={item.name} item={item} />)}
        </div>
      </Section>

      <Section id="certifications" title="Certifications">
        <CertificateGallery />
      </Section>

      <Section id="volunteering" title="Volunteering">
        <div className="ps-vol-grid">
          {volunteering.map(item => (
            <article key={item.title} className="ps-vol" tabIndex={0}
              aria-label={`${item.title}, ${item.role}`}
              style={{ '--tint': item.tint }}>
              <div className="ps-vol-top" aria-hidden="true">
                <span>{item.mark}</span><i />
              </div>
              <span className="ps-category">{item.role}</span>
              <h3>{item.title}</h3>
              <p className="ps-org">{item.organization}</p>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="contact" title="Get in touch">
        <div className="ps-contact">
          <div className="ps-contact-copy">
            <p className="ps-note-hello">Hello.</p>
            <p className="ps-note-invite">
              Let’s work together<br />on your next project.
            </p>

            <a className="ps-email-pill" href={`mailto:${EMAIL}`}>
              <svg width="19" height="19" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="1.6"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2.5" y="5" width="19" height="14" rx="3" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              <span>{EMAIL}</span>
            </a>

            <small>Colombo, Sri Lanka</small>
          </div>
          <ContactForm />
        </div>
      </Section>
    </div>
  );
}

const styles = `
.ps { padding-bottom:24px; }
.ps-section { border-top:1px solid var(--line); padding:30px 0; scroll-margin-top:14px; }
.pf-site .ps-section h2 {
  margin:0 0 17px; font:500 clamp(24px,2.3vw,30px)/1.15 Georgia,"Times New Roman",serif;
  letter-spacing:-.035em; color:var(--text);
}
.ps h3 { font-size:20px; line-height:1.25; font-weight:650; letter-spacing:-.035em; }
.ps p { color:var(--muted); }
.ps .ps-bio { max-width:850px; font-size:16px; line-height:1.72; }
.ps-project-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; }
.ps-project {
  border:1px solid var(--line); border-radius:13px; overflow:hidden;
  background:var(--panel); display:flex; flex-direction:column;
}
.ps-project-top,.ps-project-id,.ps-cert-footer,.ps-arrows,.ps-vol-top {
  display:flex; align-items:center;
}
.ps-project-top { justify-content:space-between; padding:15px 18px; gap:10px; }
.ps-project-id { gap:11px; }
.ps-project-logo {
  width:42px; height:42px; flex-shrink:0; display:grid; place-items:center;
  color:var(--tint); border:1px solid var(--tint); border-radius:9px; overflow:hidden; font-weight:750;
}
.ps-project-logo img { width:100%; height:100%; object-fit:contain; background:white; }
.ps-art { color:var(--tint); width:23%; max-width:94px; height:45px; }
.ps-project-body { display:flex; flex-direction:column; align-items:flex-start; gap:11px; padding:18px; flex:1; }
.ps-category { font:600 12px/1.5 ui-monospace,Consolas,monospace; color:var(--tint,#a8c1fa); }
.ps-project-body p,.ps-vol p,.ps-contact p { font-size:15px; line-height:1.6; }
.ps-tags { display:flex; flex-wrap:wrap; gap:5px; }
.ps-tags span { font-size:12px; background:#223148; padding:3px 8px; border-radius:5px; color:#d4e2f8; }
.ps-project-body a,.ps-pdf,.ps-contact a { color:#b7d8ff; text-underline-offset:4px; }
.ps-project-body a { font-size:14px; font-weight:650; margin-top:auto; }
.ps-gallery { max-width:900px; margin:auto; background:#111e31; border:1px solid #384a68; border-radius:13px; overflow:hidden; }
.ps-cert-stage {
  height:clamp(230px,38vw,390px); padding:14px; display:grid;
  place-items:center; background:linear-gradient(140deg,#1f304b,#152036);
}
.ps-cert-image-link { display:block; width:100%; height:100%; min-height:0; }
.ps-cert-image-link img { display:block; width:100%; height:100%; object-fit:contain; }
.ps-missing { display:grid; gap:7px; text-align:center; color:var(--muted); }
.ps-cert-footer { justify-content:space-between; flex-wrap:wrap; gap:14px; padding:17px 20px; }
.ps-cert-footer h3 { margin-top:3px; }
.ps-pdf { font-size:13px; }
.ps-arrows { gap:12px; white-space:nowrap; font-size:13px; }
.ps-arrows button {
  display:grid; place-items:center; width:40px; height:40px; border-radius:50%;
  color:white; background:#253a5b; border:1px solid #5876a0; font:28px/1 Georgia,serif;
}
.ps-arrows button:hover { background:#344f77; }
.ps-vol-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:15px; }
.ps-vol {
  position:relative; isolation:isolate; overflow:hidden; border:1px solid var(--line);
  border-radius:13px; background:#121f32; padding:17px; display:grid;
  align-content:start; gap:9px; transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease;
}
.ps-vol::before {
  content:""; position:absolute; inset:0; z-index:-1; pointer-events:none;
  background:radial-gradient(ellipse at top right,var(--tint),transparent 68%);
  opacity:.08; transition:opacity .2s ease;
}
.ps-vol-top { gap:13px; }
.ps-vol-top span { font:italic 29px/1.2 Georgia,serif; color:var(--tint); }
.ps-vol-top i { height:1px; width:35%; background:var(--tint); opacity:.52; transition:width .25s ease; }
.ps-vol:is(:hover,:focus-visible) {
  transform:translateY(-4px); border-color:var(--tint); box-shadow:0 10px 23px #03081055;
}
.ps-vol:is(:hover,:focus-visible)::before { opacity:.17; }
.ps-vol:is(:hover,:focus-visible) .ps-vol-top i { width:65%; }
.ps-vol .ps-org { color:#d8e4f7; font-weight:550; font-size:14px; }
.ps-contact {
  display:grid; grid-template-columns:1fr 1.5fr; gap:24px; padding:20px;
  background:var(--panel); border:1px solid var(--line); border-radius:12px;
}
.ps-contact-copy,.ps-form,.ps-form label { display:grid; align-content:start; gap:9px; }
.ps-contact-copy a { overflow-wrap:anywhere; }
.ps-contact small,.ps-form [role=status] { color:var(--muted); font-size:13px; }
.ps-fields { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.ps-form label { gap:4px; font-size:14px; min-width:0; }
.ps-form input,.ps-form textarea {
  width:100%; min-width:0; padding:9px 11px; color:var(--text); background:#0b1525;
  border:1px solid #425674; border-radius:6px;
}
.ps-form textarea { resize:vertical; }
.ps-form button {
  width:fit-content; min-height:40px; padding:7px 15px; border-radius:6px;
  background:#97c9ff; color:#0a1728; border:0; font-weight:700;
}
.ps-form button:disabled { opacity:.65; }
.ps-form [role=status]:empty { display:none; }
@media(max-width:760px) {
  .ps-project-grid,.ps-contact { grid-template-columns:1fr; }
  .ps-vol-grid { grid-template-columns:1fr; }
  .ps-section { padding:24px 0; }
}
@media(max-width:480px) { .ps-fields { grid-template-columns:1fr; } }
@media(prefers-reduced-motion:reduce) {
  .ps-vol,.ps-vol::before,.ps-vol-top i { transition:none; }
  .ps-vol:is(:hover,:focus-visible) { transform:none; }
}

.ps-contact-copy { align-content:center; gap:10px; }

.ps-contact-copy .ps-contact-hello {
  color:#9ecbff;
  font:italic 19px/1.2 Georgia,serif;
  margin:0;
}

.ps-contact-copy .ps-contact-invite {
  color:#f0f4ff;
  font:italic 400 clamp(26px,2.6vw,37px)/1.14 Georgia,"Times New Roman",serif;
  letter-spacing:-.035em;
  margin:0;
}

.ps-contact-copy .ps-contact-note {
  color:#bdcbe0;
  max-width:34ch;
  font-size:14px;
  line-height:1.6;
  margin:3px 0;
}

.ps-contact-copy a { width:fit-content; }

/* Contact email pill */
.ps-contact-copy { align-content:center; gap:10px; min-width:0; }
.ps-contact-copy .ps-note-hello {
  margin:0; color:#a8caff; font:italic 19px/1.2 Georgia,serif;
}
.ps-contact-copy .ps-note-invite {
  margin:0; color:#f2f5ff;
  font:italic 400 clamp(26px,2.6vw,37px)/1.16 Georgia,serif;
  letter-spacing:-.035em;
}
.ps-contact-copy a.ps-email-pill {
  display:inline-flex; align-items:center; gap:10px;
  width:fit-content; max-width:100%; margin:7px 0 2px;
  padding:9px 15px; border:1px solid #526f9e; border-radius:24px;
  background:#101f39; color:#d6e7ff; text-decoration:none;
  font-size:14px; font-weight:600;
  transition:background-color .18s ease,border-color .18s ease;
}
.ps-email-pill svg { flex-shrink:0; color:#91c8ff; }
.ps-email-pill span { min-width:0; overflow-wrap:anywhere; }
.ps-contact-copy a.ps-email-pill:is(:hover,:focus-visible) {
  background:#1b385e; border-color:#9bceff; color:#fff;
}
.ps-contact-copy small { color:#afbdd3; font-size:13px; }
`;
