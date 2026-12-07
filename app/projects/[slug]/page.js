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
    <main className="wrap pd deep" style={{ '--c': p.color, ...(x.agentColor ? { '--agent': x.agentColor } : {}) }}>
      <a className="back" href={`/#${p.slug}`}>← Back to projects</a>

      <header className="dHero">
        <div className="dKicker">{x.kicker}</div>
        <h1>{p.name}</h1>
        <blockquote>“{x.problem}”</blockquote>
        <p className="dPitch">{x.pitch}</p>
        <div className="pdActs">
          <a className="mini" href={live} {...ext}>Try it live →</a>
        </div>
        <div className="dStack">{x.stack.map((t) => <span key={t}>{t}</span>)}</div>
        {x.stats && <div className="dStats">{x.stats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>}
      </header>
      {p.image && <img className="dBanner" src={p.image} alt={`${p.name} banner`} />}

      <Sec eyebrow="THE PROBLEM" title={x.problemTitle}><p className="dBody">{x.problemBody}</p></Sec>

      {x.fixTitle && <Sec eyebrow="THE FIX" title={x.fixTitle}><p className="dBody">{x.fixBody}</p></Sec>}

      {x.how && <Sec eyebrow="HOW IT WORKS" title={x.howTitle}>
        <div className="steps four">{x.how.map((h, i) => (
          <article key={h.t} className="step"><div className="stepTop"><span className="num">{i + 1}</span></div><h3>{h.t}</h3><p>{h.d}</p></article>
        ))}</div>
      </Sec>}

      {x.can && <Sec eyebrow="WHAT IT CAN DO" title={x.canTitle}>
        <div className="steps">{x.can.map(([t, d, w]) => (
          <article key={t} className="step"><h3>{t}</h3><p>{d}</p><div className="what">{w}</div></article>
        ))}</div>
      </Sec>}

      {x.next && <Sec eyebrow="ROADMAP" title={x.nextTitle} intro={x.nextIntro}>
        <div className="steps">{x.next.map(([t, d]) => (
          <article key={t} className="step soon"><div className="stepTop"><span className="kind">Coming next</span></div><h3>{t}</h3><p>{d}</p></article>
        ))}</div>
      </Sec>}

      <Sec eyebrow={x.how ? "ARCHITECTURE" : "HOW A REQUEST FLOWS"} title={x.flowTitle} intro={x.flowIntro}>
        <div className="legend"><span className="lg agent" /> agent: calls tools and decides the next step itself {(x.flow || x.arch.flat()).some((f) => f && f.you) && <><span className="lg you" /> you</>} <span className="lg" /> fixed step</div>
        {x.arch ? (
          <div className="arch">
            {x.arch.map((row, ri) => (
              <div key={ri} className="archRow">
                {row.map((n, ci) => n ? (
                  <div key={ci} className={['archNode', n.agent && 'agent', n.you && 'you', n.span && 'span'].filter(Boolean).join(' ')}>
                    <b>{n.t}</b><span>{n.d}</span>
                  </div>
                ) : <div key={ci} className="archGap" aria-hidden="true" />)}
              </div>
            ))}
          </div>
        ) : (
        <ol className="flow">
          {x.flow.map((f, i) => (
            <li key={i} className={[f.parallel && 'par', f.agent && 'agent', f.you && 'you'].filter(Boolean).join(' ') || undefined}>
              {f.you && <span className="who">YOU</span>}
              {f.agent && <span className="who">AGENT</span>}
              <b>{f.t}</b>
              {f.cells && <div className="cells">{f.cells.map((c) => <span key={c}>{c}</span>)}<span className="more">+ more, all at once</span></div>}
              <span className="fd">{f.d}</span>
              {f.tools && <span className="tools">TOOLS {f.tools}</span>}
            </li>
          ))}
        </ol>
        )}
      </Sec>

      {x.steps && <Sec eyebrow="WHAT EACH STEP DOES" title={x.stepsTitle}>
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
      </Sec>}

      {x.exec && <Sec eyebrow="EXECUTION MODEL" title={x.execTitle}>
        <div className="xp">
          {x.exec.map((r) => (
            <div key={r.label} className="xpRow">
              <div className={`xpLabel${r.type === 'sequential' ? '' : ' hi'}`}>{r.label}</div>
              {r.type === 'parallel' && <div className="xpPar">{r.cells.map((c) => <span key={c} className="xpBox on">{c}</span>)}</div>}
              {r.type === 'sequential' && <div className="xpSeq">{r.chain.map((c, i) => (
                <span key={c} className="xpStep">{i > 0 && <svg className="xpArrow" viewBox="0 0 40 12" aria-hidden="true"><path d="M0 6h36M30 1l6 5-6 5" /></svg>}<span className="xpBox">{c}</span></span>
              ))}</div>}
              {r.type === 'fork' && <div className="xpFork">
                <span className="xpBox">{r.from}</span>
                <svg className="xpBranch" viewBox="0 0 70 90" aria-hidden="true"><path d="M0 45 L60 12 M54 8l7 4-5 6" /><path className="dash" d="M0 45 L60 78 M55 83l6-5-7-3" /></svg>
                <div className="xpEnds"><span className="xpBox plain">{r.main}</span><span className="xpBox on dashed">{r.alt}</span></div>
              </div>}
              {r.note && <div className="xpNote">{r.note}</div>}
            </div>
          ))}
        </div>
      </Sec>}

      {x.who && <Sec eyebrow="WHO IT’S FOR" title={x.whoTitle}>
        <div className="trade">
          <div className="tradeHead two"><span>Who</span><span>Example question</span></div>
          {x.who.map(([w, q]) => <div key={w} className="tradeRow two"><b>{w}</b><span>{q}</span></div>)}
        </div>
      </Sec>}

      {x.tradeoffs && <Sec eyebrow="DECISIONS AND TRADEOFFS" title="What I chose, and what it costs.">
        <div className="trade">
          <div className="tradeHead"><span>Decision</span><span>Why</span><span>Tradeoff</span></div>
          {x.tradeoffs.map(([d, w, t]) => <div key={d} className="tradeRow"><b>{d}</b><span>{w}</span><span className="cost">{t}</span></div>)}
        </div>
      </Sec>}

      {x.real && <Sec eyebrow="IN THE REAL WORLD" title={x.realTitle} intro={x.realIntro}>
        <div className="xp"><div className="xpSeq real">{x.real.map((n, i) => (
          <span key={n.t} className="xpStep">{i > 0 && <svg className="xpArrow" viewBox="0 0 40 12" aria-hidden="true"><path d="M0 6h36M30 1l6 5-6 5" /></svg>}
            <span className={['archNode', n.agent && 'agent', n.you && 'you'].filter(Boolean).join(' ')}><b>{n.t}</b><span>{n.d}</span></span>
          </span>
        ))}</div></div>
      </Sec>}

      {x.security && <Sec eyebrow="SECURITY & PRIVACY" title={x.securityTitle} intro={x.securityIntro}>
        <div className="exec two">{x.security.map(([t, d]) => <div key={t}><b>{t}</b><p>{d}</p></div>)}</div>
      </Sec>}

      <Sec eyebrow="WHAT IT’S BUILT ON" title={x.builtTitle || "The stack."}>
        <div className="builtGrid">{x.builtOn.map(([k, v]) => <div key={k}><span>{k}</span><p>{v}</p></div>)}</div>
        {x.liveTitle && <div className="liveBox"><b><i aria-hidden="true" />{x.liveTitle}</b><p>{x.liveBody}</p></div>}
      </Sec>

      {pics.length > 0 && <Sec eyebrow="SCREENS" title="Inside the app."><div className="gallery">{pics.map((src) => <img key={src} src={src} alt={`${p.name} screenshot`} loading="lazy" />)}</div></Sec>}

      <div className="dCta"><a className="mini" href={live} {...ext}>Open {p.name} →</a></div>
    </main>
  );
}
