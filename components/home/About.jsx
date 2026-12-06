import { TechLogo, techTile } from '@/components/logos';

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

// Letters (or words) spread across the column's full width, each rising in turn.
export function Spread({ text, className, words = false, delay = 0, as: Tag = 'p' }) {
  const parts = words ? text.split(' ') : [...text.replace(/ /g, '')];
  return (
    <Tag className={`spread ${className || ''}`} data-rv aria-label={text}>
      {parts.map((p, i) => (
        <span key={i} aria-hidden="true" style={{ '--k': i + delay }}>{p}</span>
      ))}
    </Tag>
  );
}

// The kinds of work on the projects page, as plain words for the pill row.
const BUILDS = ['Booking systems', 'Back offices', 'Dashboards', 'Mobile apps', 'Shopify stores', 'Motion films', 'Data analysis'];

const isSchool = (e) => /universit|college|school|bs |bachelor/i.test(`${e.title} ${e.organization}`);
const isOrigin = (e) => /hello world|first line of code/i.test(`${e.title} ${e.organization}`);

export default function About({ data }) {
  const { profile, experiences, tech, certs, memberships } = data;
  const paras = (profile.about || '').split(/\r?\n\s*\r?\n/).map((s) => s.trim()).filter(Boolean);
  const school = experiences.filter(isSchool);
  const work = experiences.filter((e) => !isSchool(e) && !isOrigin(e));
  const origin = experiences.find(isOrigin);

  const groups = [];
  for (const t of tech) {
    const name = t.category || 'Tools';
    let g = groups.find((x) => x.name === name);
    if (!g) { g = { name, items: [] }; groups.push(g); }
    g.items.push(t);
  }

  return (
    <section id="about" className="hsec about">
      <SecHead n="01" label="about me" />
      <div className="about-grid">
        <div className="about-intro">
          <h2 className="about-hello" data-rv>hello, world<span>!</span></h2>
          <p className="about-sub" data-rv style={{ '--d': '80ms' }}>got a minute? let me introduce myself.</p>

          <h3 className="about-h" data-rv>my profile</h3>
          {paras.map((p, i) => (
            <p key={i} className="about-p" data-rv style={{ '--d': `${i * 80}ms` }}>{p}</p>
          ))}
        </div>

        <div className="about-col">
          {school.length > 0 && (
            <List title="Education" items={school.map((e) => ({ a: e.title, b: `${e.organization} (${e.year_label})` }))} />
          )}
          {certs.length > 0 && (
            <List title="Certifications" items={certs.map((c) => ({ a: c.title, b: c.issuer, href: c.url }))} />
          )}
          {memberships.length > 0 && (
            <List title="Leadership & involvement" items={memberships.map((m) => ({ a: m.name, href: m.url }))} />
          )}
          {origin && <List title="Where it started" items={[{ a: origin.organization, b: origin.year_label }]} />}
        </div>

        <div className="about-col">
          <List title="Experience" items={work.map((e) => ({ a: `${e.organization}: ${e.title}`, b: e.year_label, now: e.is_current }))} />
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
          <div className="tools-group" data-rv>
            <h3>What I build</h3>
            <ul className="pills">
              {BUILDS.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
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
