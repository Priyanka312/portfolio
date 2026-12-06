'use client';
import { useEffect, useState } from 'react';
import Skills from '../components/Skills.js';
import ChatBot from '../components/ChatBot.js';
import NeuralCard from '../components/NeuralCard.js';
import { person, education, jobs, ships } from '../lib/profile.js';

// Shows the picture if the file exists in /public/images, otherwise the fallback text.
function Pic({ src, alt, fallback }) {
  const [ok, setOk] = useState(Boolean(src));
  if (!src || !ok) return fallback;
  return <img src={src} alt={alt} onError={() => setOk(false)} />;
}

function Eyebrow({ children }) {
  return <div className="eyebrow">{children}</div>;
}



const NAV = [['about', 'About'], ['skills', 'Skills'], ['education', 'Education'], ['work', 'Work'], ['projects', 'Projects'], ['contact', 'Contact']];

export default function Home() {
  // Highlight the section in view.
  const [active, setActive] = useState('about');
  const [replay, setReplay] = useState(0);
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' });
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  // "Try it" on the PriBot card (#pribot) opens the assistant.
  useEffect(() => {
    const onHash = () => { if (location.hash === '#pribot') window.dispatchEvent(new Event('pribot:open')); };
    const t = setTimeout(onHash, 300);
    window.addEventListener('hashchange', onHash);
    return () => { clearTimeout(t); window.removeEventListener('hashchange', onHash); };
  }, []);

  return (
    <main>
      <nav className="nav" aria-label="Sections">
        <div className="wrap navIn">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'on' : undefined} aria-current={active === id ? 'true' : undefined}>{label}</a>)}
          <span className="navBtns">
            <a className="btn sm" href="#projects">Projects</a>
            <a className="btn sm gold" href={person.resume} target="_blank" rel="noreferrer">Resume</a>
          </span>
        </div>
      </nav>

      <section id="about" className="wrap hero">
        <h1>{person.name}</h1>
        <div className="heroRow">
          <div className="photoWrap">
            <div className="photo"><Pic src="/images/photo.jpg" alt={person.name} fallback="PS" /></div>
            <span className="loc">{person.location}</span>
            <div className="neural"><NeuralCard key={replay} active onReplay={() => setReplay((n) => n + 1)} /></div>
          </div>
          <div className="heroText">
            <div className="eyebrow">{person.tagline.toUpperCase()}</div>
            <p className="headline">
              {person.headline.map(([plain, gold], i) => <span key={i}>{plain}{gold && <em>{gold}</em>}{i < person.headline.length - 1 ? ' ' : ''}</span>)}
              <span className="caret" aria-hidden="true">|</span>
            </p>
            <div className="keys">{person.keywords.map((k) => <span key={k}>{k}</span>)}</div>
            <p className="intro">{person.intro}</p>
          </div>
        </div>
      </section>

      <Skills />

      <section id="education" className="wrap">
        <Eyebrow>EDUCATION</Eyebrow>
        <h2>My academic path</h2>
        <article className="card" style={{ '--c': '#E5484D' }}>
          <div className="logo" style={education.logoBg ? { background: education.logoBg } : undefined}><Pic src={education.logo} alt={education.school} fallback="Drexel" /></div>
          <div className="body">
            <div className="title">{education.school}</div>
            <div className="role">{education.degree}</div>
            <div className="meta"><span className="when">{education.when}</span><span>{education.gpa}</span><span>{education.where}</span></div>
            <div className="tags">{education.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          </div>
        </article>
      </section>

      <section id="work" className="wrap">
        <Eyebrow>WORK</Eyebrow>
        <h2>Where I made an impact</h2>
        <div className="stack">
          {jobs.map((j) => (
            <article key={j.co} className="card" style={{ '--c': j.color }}>
              <div className="logo"><Pic src={j.logo} alt={j.co} fallback={j.co.split(' ')[0]} /></div>
              <div className="body">
                <div className="title">{j.co}<span className="type">{j.type}</span></div>
                <div className="role">{j.role}</div>
                <div className="meta">
                  <span className="when">{j.when}</span><span>{j.industry}</span>
                  {j.stats.map(([n, l]) => <span key={l}><b>{n}</b> {l}</span>)}
                </div>
                <ul>{j.points.map(([a, h, z]) => <li key={h}>{a}<strong>{h}</strong>{z}</li>)}</ul>
                <div className="tags">{j.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="wrap">
        <Eyebrow>PROJECTS</Eyebrow>
        <h2>Things I&apos;ve shipped</h2>
        <div className="ships">
          {ships.map((p) => (
            <article key={p.name} className="ship" style={{ '--c': p.color }}>
              <div className="shot"><Pic src={p.image} alt={`${p.name} screenshot`} fallback={<span>{p.name}</span>} /></div>
              <div className="shipBody">
                <div className="title">{p.name}
                  <a className="mini" href={p.live} {...(p.live.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>Try it</a>
                  <a className="mini ghost" href={p.code} target="_blank" rel="noreferrer">View code</a>
                </div>
                <div className="sub">{p.sub}</div>
                <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="wrap">
        <div className="contact">
          <h2>Let&apos;s connect</h2>
          <p>Open for opportunities.</p>
          <div className="btns">
            <a className="btn gold" href={`mailto:${person.email}`}>Email me</a>
            <a className="btn" href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={person.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href={person.resume} target="_blank" rel="noreferrer">Resume (PDF)</a>
          </div>
        </div>
      </section>

      <ChatBot />
    </main>
  );
}
