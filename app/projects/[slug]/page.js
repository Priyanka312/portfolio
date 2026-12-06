import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import { ships } from '../../../lib/profile.js';
import { details } from '../../../lib/details.js';

// Every image dropped into public/projects/<slug>/ shows up in that project's gallery (sorted by file name).
function gallery(slug) {
  try {
    const dir = path.join(process.cwd(), 'public', 'projects', slug);
    return fs.readdirSync(dir).filter((f) => /\.(png|jpe?g|webp|gif)$/i.test(f)).sort().map((f) => `/projects/${slug}/${f}`);
  } catch { return []; }
}

export function generateStaticParams() {
  return ships.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = ships.find((x) => x.slug === slug);
  return { title: p ? `${p.name} · Priyanka Silveri` : 'Project' };
}

export default async function Project({ params }) {
  const { slug } = await params;
  const p = ships.find((x) => x.slug === slug);
  if (!p) notFound();
  const pics = gallery(slug);
  const live = p.live.startsWith('#') ? `/${p.live}` : p.live;
  const x = details[slug];
  if (x) return <Deep p={p} x={x} live={live} pics={pics} />;
  return (
    <main className="wrap pd" style={{ '--c': p.color }}>
      <a className="back" href={`/#${p.slug}`}>← Back to projects</a>
      <article className="pdHero">
        {p.image && <img src={p.image} alt={`${p.name} banner`} />}
        <div className="pdBody">
          <h1>{p.name}</h1>
          <div className="sub">{p.sub}</div>
          <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
          <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          <div className="pdActs">
            <a className="mini" href={live} {...(live.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>Try it →</a>
            <a className="mini ghost" href={p.code} target="_blank" rel="noreferrer">View code</a>
          </div>
        </div>
      </article>
      {pics.length > 0 && <div className="gallery">{pics.map((src) => <img key={src} src={src} alt={`${p.name} screenshot`} loading="lazy" />)}</div>}
    </main>
  );
}

function Sec({ eyebrow, title, intro, children }) {
  return (
    <section className="dSec">
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {intro && <p className="dIntro">{intro}</p>}
      {children}
    </section>
  );
}

function Deep({ p, x, live, pics }) {
  const ext = live.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {};
  return (
    <main className="wrap pd deep" style={{ '--c': p.color }}>
      <a className="back" href={`/#${p.slug}`}>← Back to projects</a>

      <header className="dHero">
        <div className="dKicker">{x.kicker}</div>
        <h1>{p.name}</h1>
        <blockquote>“{x.problem}”</blockquote>
        <p className="dPitch">{x.pitch}</p>
        <div className="pdActs">
          <a className="mini" href={live} {...ext}>Try it live →</a>
          <a className="mini ghost" href={p.code} target="_blank" rel="noreferrer">View code</a>
        </div>
        <div className="dStack">{x.stack.map((t) => <span key={t}>{t}</span>)}</div>
      </header>
      {p.image && <img className="dBanner" src={p.image} alt={`${p.name} banner`} />}

      <Sec eyebrow="THE PROBLEM" title={x.problemTitle}><p className="dBody">{x.problemBody}</p></Sec>

      <Sec eyebrow="HOW A REQUEST FLOWS" title={x.flowTitle} intro={x.flowIntro}>
        <div className="legend"><span className="lg agent" /> agent: does its own step with its tools <span className="lg" /> you or the workflow</div>
        <ol className="flow">
          {x.flow.map((f, i) => (
            <li key={i} className={[f.parallel && 'par', f.agent && 'agent'].filter(Boolean).join(' ') || undefined}>
              <b>{f.t}</b>
              {f.cells && <div className="cells">{f.cells.map((c) => <span key={c}>{c}</span>)}<span className="more">+ more, all at once</span></div>}
              <span className="fd">{f.d}</span>
              {f.tools && <span className="tools">TOOLS {f.tools}</span>}
            </li>
          ))}
        </ol>
      </Sec>

      <Sec eyebrow="WHAT EACH STEP DOES" title={x.stepsTitle}>
        <div className="steps">
          {x.steps.map((s, i) => (
            <article key={s.n} className="step">
              <div className="stepTop"><span className="num">{i + 1}</span><span className="kind">{s.kind}</span></div>
              <h3>{s.n}</h3>
              <div className="what">{s.what}</div>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </Sec>

      <Sec eyebrow="EXECUTION MODEL" title={x.execTitle}>
        <div className="xm">
          <div className="xmBox">
            <span className="kind">Parallel</span><b>Store × item searches</b>
            <div className="lanes">{x.exec.parallel.lanes.map((l, i) => <div key={l} className="lane"><span>{l}</span><i style={{ animationDelay: `${i * 0.15}s` }} /></div>)}</div>
            <div className="xmNote">⇉ {x.exec.parallel.note}</div>
          </div>
          <div className="xmBox">
            <span className="kind">Sequential</span><b>The main pipeline</b>
            <div className="chain">{x.exec.sequential.chain.map((c, i) => <span key={c} className="chip" style={{ animationDelay: `${i * 0.5}s` }}>{c}</span>)}</div>
            <div className="xmNote">→ {x.exec.sequential.note}</div>
          </div>
          <div className="xmBox">
            <span className="kind">Fallback</span><b>Always answers</b>
            <div className="fb">{x.exec.fallback.rows.map(([a, b, c]) => (
              <div key={a} className="fbRow"><span className="ok">{a}</span><span className="arr"><em>✕ {b}</em>→</span><span className="alt">{c}</span></div>
            ))}</div>
            <div className="xmNote">✓ {x.exec.fallback.note}</div>
          </div>
        </div>
      </Sec>

      <Sec eyebrow="WHAT IT’S BUILT ON" title={x.builtTitle}>
        <div className="builtGrid">{x.builtOn.map(([k, v]) => <div key={k}><span>{k}</span><p>{v}</p></div>)}</div>
        {x.liveTitle && <div className="liveBox"><b><i aria-hidden="true" />{x.liveTitle}</b><p>{x.liveBody}</p></div>}
      </Sec>

      {pics.length > 0 && <Sec eyebrow="SCREENS" title="Inside the app."><div className="gallery">{pics.map((src) => <img key={src} src={src} alt={`${p.name} screenshot`} loading="lazy" />)}</div></Sec>}

      <div className="dCta"><a className="mini" href={live} {...ext}>Open {p.name} →</a></div>
    </main>
  );
}
