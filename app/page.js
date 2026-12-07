'use client';
import { useEffect, useRef, useState } from 'react';
import Skills from '../components/Skills.js';
import ChatBot from '../components/ChatBot.js';
import NeuralCard from '../components/NeuralCard.js';
import { person, education, jobs, ships, duration } from '../lib/profile.js';

// Shows the picture if the file exists in /public/images, otherwise the fallback text.
function Pic({ src, alt, fallback }) {
  const [ok, setOk] = useState(Boolean(src));
  const ref = useRef(null);
  // An image can fail before React attaches onError (server-rendered page), so check once on mount too.
  useEffect(() => { const i = ref.current; if (i && i.complete && !i.naturalWidth) setOk(false); }, []);
  if (!src || !ok) return fallback;
  return <img ref={ref} src={src} alt={alt} onError={() => setOk(false)} />;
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
        <div className="heroRow">
          <div className="photoWrap">
            <div className="photo"><Pic src="/images/photo.jpg" alt={person.name} fallback={<img src="/images/avatar-wide.jpg" alt={person.name} />} /></div>
            <div className="neural"><NeuralCard key={replay} active onReplay={() => setReplay((n) => n + 1)} /></div>
          </div>
          <div className="heroText">
            <h1>{person.name}</h1>
            <div className="eyebrow">{person.tagline.toUpperCase()}</div>
            <div className="keys">{person.keywords.map((k) => <span key={k}>{k}</span>)}</div>
            <p className="intro">{person.intro}</p>
            <p className="headline">
              {person.headline.map(([plain, gold], i) => <span key={i} className="hl">{plain}{gold && <em>{gold}</em>}{i === person.headline.length - 1 && <span className="caret" aria-hidden="true">|</span>}</span>)}
            </p>
          </div>
        </div>
      </section>

      <Skills />

      <section id="education" className="wrap">
        <Eyebrow>EDUCATION</Eyebrow>
        <h2>My academic path</h2>
        <article className="job" style={{ '--c': '#F2B33D' }}>
          <div className="jobHead">
            <div className="logo" style={education.logoBg ? { background: education.logoBg } : undefined}><Pic src={education.logo} alt={education.school} fallback="Drexel" /></div>
            <div className="jobId">
              <div className="title">{education.school}<span className="type">Master&apos;s</span></div>
              <div className="role">{education.degree}</div>
              <div className="meta"><span className="when">{education.when}</span><span>{education.gpa}</span><span>{education.where}</span></div>
            </div>
          </div>
          <div className="tags">{education.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
        </article>
      </section>

      <section id="work" className="wrap">
        <Eyebrow>WORK</Eyebrow>
        <h2>Where I made an impact</h2>
        <div className="stack">
          {jobs.map((j) => (
            <article key={j.co} className="job" style={{ '--c': j.color }}>
              <div className="jobHead">
                <div className="logo"><Pic src={j.logo} alt={j.co} fallback={j.co.split(' ')[0]} /></div>
                <div className="jobId">
                  <div className="title"><a className="co" href={j.href} target="_blank" rel="noreferrer">{j.co}</a><span className="type">{j.type}</span></div>
                  <div className="focus"><i aria-hidden="true" />{j.focus}</div>
                  <div className="role">{j.role}</div>
                  <div className="meta"><span className="when">{j.when}</span>{j.where && <span>{j.where}</span>}</div>
                </div>
                <span className="dur">{duration(j.start, j.end)}</span>
              </div>
              <div className="stats">{j.stats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
              <ul className="pts">{j.points.map((t) => <li key={t}>{t.split('**').map((x, i) => (i % 2 ? <strong key={i}>{x}</strong> : x))}</li>)}</ul>
              <div className="tags">{j.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="wrap">
        <Eyebrow>PROJECTS</Eyebrow>
        <h2>Things I&apos;ve shipped</h2>
        <div className="ships">
          {ships.map((p) => (
            <article key={p.name} id={p.slug} className="ship" style={{ '--c': p.color }}>
              <div className="shot"><Pic src={p.image} alt={`${p.name} screenshot`} fallback={<span>{p.name}</span>} /></div>
              <div className="shipBody">
                <div className="title shipTitle">{p.name}
                  <span className="shipActs">
                    <a className="mini" href={p.live} {...(p.live.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>Try it →</a>
                    <a className="mini ghost" href={`/projects/${p.slug}`}>View project</a>
                  </span>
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
          <div className="eyebrow">LET&apos;S CONNECT</div>
          <h2>Open to the right opportunity.</h2>
          <p>Product, strategy, or operations. If you&apos;re building in AI, data, or SaaS, I&apos;d love to connect.</p>
          <div className="btns">
            <a className="btn gold" href={`mailto:${person.email}`}>Send an email</a>
            <a className="btn" href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={person.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </section>

      <footer className="foot">
        <span>© {new Date().getFullYear()} Priyanka Silveri. All rights reserved.</span>
        <span className="built">Built with
          {[['Claude Code', 'https://claude.com/claude-code', '/images/tools/claude-code.png'], ['ElevenLabs', 'https://elevenlabs.io', '/images/tools/elevenlabs.png'], ['n8n', 'https://n8n.io', '/images/tools/n8n.png']].map(([n, href, img]) => (
            <a key={n} className="tool" href={href} target="_blank" rel="noreferrer" title={n}><Pic src={img} alt={n} fallback={<span>{n}</span>} /></a>
          ))}
          <em>and native human ingenuity</em></span>
      </footer>
      <ChatBot />
    </main>
  );
}
