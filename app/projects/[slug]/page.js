import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import { ships } from '../../../lib/profile.js';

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
