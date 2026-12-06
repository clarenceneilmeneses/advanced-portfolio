import { TechLogo, techTile } from '@/components/logos';
import Lanyard from './Lanyard';

export function SecHead({ n, label }) {
  return (
    <div className="sec-num" data-rv>
      <span className="num" aria-hidden="true">
        {[...n].map((ch, i) => <span key={i} style={{ '--k': i }}>{ch}</span>)}
      </span>
      <span className="lbl">{label}</span>
    </div>
  );
}

// Letters spread to the column's full width, each one rising in turn.
function Spread({ text, className, words = false, delay = 0 }) {
  const parts = words ? text.split(' ') : [...text.replace(/ /g, '')];
  return (
    <p className={`spread ${className || ''}`} data-rv aria-label={text}>
      {parts.map((p, i) => (
        <span key={i} aria-hidden="true" style={{ '--k': i + delay }}>{p}</span>
      ))}
    </p>
  );
}

const isSchool = (e) => /universit|college|school|bs |bachelor/i.test(`${e.title} ${e.organization}`);
const isOrigin = (e) => /hello world|first line of code/i.test(`${e.title} ${e.organization}`);

export default function About({ data, accent }) {
  const { profile, experiences, tech, certs, memberships, socials } = data;
  const paras = (profile.about || '').split(/\r?\n\s*\r?\n/).map((s) => s.trim()).filter(Boolean);
  const school = experiences.filter(isSchool);
  const work = experiences.filter((e) => !isSchool(e) && !isOrigin(e));
  const origin = experiences.find(isOrigin);

  const groups = [];
  for (const t of tech) {
    const g = groups.find((x) => x.name === t.category) || (groups.push({ name: t.category || 'Tools', items: [] }), groups.at(-1));
    g.items.push(t);
  }

  return (
    <section id="about" className="hsec about">
      <SecHead n="01" label="about me" />
      <div className="about-grid">
        <div className="about-card">
          <Lanyard profile={profile} socials={socials} accent={accent} />
        </div>

        <div className="about-main">
          <Spread text="hello, world!" className="hello" />
          <Spread text="got a minute? let me introduce myself." className="sub" words delay={8} />

          <h2 className="about-h" data-rv>my profile</h2>
          {paras.map((p, i) => (
            <p key={i} className="about-p" data-rv style={{ '--d': `${i * 80}ms` }}>{p}</p>
          ))}

          <div className="about-cols">
            <div>
              {school.length > 0 && (
                <List title="Education" items={school.map((e) => ({ a: e.title, b: `${e.organization} (${e.year_label})` }))} />
              )}
              {certs.length > 0 && (
                <List title="Certifications" items={certs.map((c) => ({ a: c.title, b: c.issuer, href: c.url }))} />
              )}
              {memberships.length > 0 && (
                <List title="Leadership & involvement" items={memberships.map((m) => ({ a: m.name, href: m.url }))} />
              )}
              {origin && (
                <List title="Where it started" items={[{ a: origin.organization, b: origin.year_label }]} />
              )}
            </div>
            <div>
              <List title="Experience" items={work.map((e) => ({ a: `${e.organization}: ${e.title}`, b: e.year_label, now: e.is_current }))} />
            </div>
          </div>
        </div>

        <aside className="about-tools" aria-label="Tools I work with">
          {groups.map((g, gi) => (
            <div key={g.name} className="tools-group" data-rv style={{ '--d': `${gi * 70}ms` }}>
              <h3>{g.name}</h3>
              <ul>
                {g.items.map((t, i) => {
                  const tile = techTile(t.name);
                  return (
                    <li key={t.id || t.name} style={{ '--k': i }}>
                      <span className={`tool${tile ? ' brand' : ''}`} tabIndex={0} style={tile ? { background: tile.bg, color: tile.fg } : undefined} data-hot>
                        <TechLogo name={t.name} size={24} />
                        <span className="tool-tip">{t.name}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}

function List({ title, items }) {
  return (
    <div className="about-list" data-rv>
      <h3>{title}</h3>
      <ul>
        {items.map((it, i) => (
          <li key={i}>
            {it.href ? <a href={it.href} target="_blank" rel="noreferrer">{it.a}</a> : <span>{it.a}</span>}
            {it.now && <em className="now">now</em>}
            {it.b && <small>{it.b}</small>}
          </li>
        ))}
      </ul>
    </div>
  );
}
