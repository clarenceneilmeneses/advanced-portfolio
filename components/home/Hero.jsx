// The first screen: who I am on the left, my photo on the right.
export default function Hero({ profile }) {
  const role = (profile.headline || '').replace(/\s*\\\s*/g, ' · ');
  const [lead] = (profile.about || '').split(/\r?\n\s*\r?\n/);
  // "…graduate of X. I build the systems small businesses run on." → the last sentence.
  const tagline = (lead || '').split(/(?<=\.)\s+/).filter(Boolean).pop();
  const words = (profile.name || '').split(' ');
  const last = words.pop();

  return (
    <section id="top" className="hp">
      <div className="hp-text">
        <p className="hp-hi" data-rv>hello, I&apos;m</p>
        <h1 className="hp-name" data-rv style={{ '--d': '80ms' }}>
          {words.join(' ')} <span>{last}</span>
        </h1>
        <p className="hp-role" data-rv style={{ '--d': '160ms' }}>{role}</p>
        {tagline && <p className="hp-tag" data-rv style={{ '--d': '220ms' }}>{tagline}</p>}
        <div className="hp-btns" data-rv style={{ '--d': '300ms' }}>
          {profile.calendly_url && <a className="hbtn acc" href={profile.calendly_url} target="_blank" rel="noreferrer">Book a call</a>}
          {profile.resume_dev_url && <a className="hbtn solid" href={profile.resume_dev_url} target="_blank" rel="noreferrer">Download CV</a>}
          <a className="hbtn" href="#work">See my work</a>
        </div>
        <p className="hp-where" data-rv style={{ '--d': '360ms' }}>{profile.location}</p>
      </div>

      <div className="hp-photo" data-rv style={{ '--d': '120ms' }}>
        {profile.avatar_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={profile.avatar_url} alt={profile.name} fetchPriority="high" />
        )}
      </div>
    </section>
  );
}
