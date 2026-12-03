// pages/Home.jsx: cozy room picture, hero with a terminal card, quick facts, featured project and 3 stat callouts
function Terminal() {
  return (
    <div className="terminal" aria-label="About me, terminal style">
      <div className="term-bar" aria-hidden="true"><i /><i /><i /><span>ankhaa@gachon: ~</span></div>
      <div className="term-body">
        {TERMINAL.map(([cmd, out]) => (
          <p key={cmd}>
            <span className="term-cmd"><b aria-hidden="true">$</b> {cmd}</span>
            <span className="term-out">{out}</span>
          </p>
        ))}
        <p><span className="term-cmd"><b aria-hidden="true">$</b> <span className="caret" aria-hidden="true" /></span></p>
      </div>
    </div>
  );
}

function Home() {
  usePageTitle('Home');
  const techCount = new Set(PROJECTS.flatMap((p) => p.tech)).size;
  const featured = PROJECTS.find((p) => p.featured);
  return (
    <>
      <figure className="room-scene">
        <img src="cozy-room.svg?v=1" width="1920" height="1080"
          alt="A cozy Christmas living room: a decorated tree with gifts, a fireplace with stockings, Santa waving and two elves" />
        <figcaption>🎄 Welcome in, make yourself cozy</figcaption>
      </figure>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{PROFILE.major} student · Gachon University</p>
          <h1>Hi, I'm <span className="accent">{PROFILE.name}</span>.</h1>
          <p className="lead">{HERO_LEAD}</p>
          <div className="cta">
            <Link className="btn" to="/projects">See my projects</Link>
            <Link className="btn ghost" to="/about">About me</Link>
            <a className="btn ghost" href={HUB}>Homework hub</a>
          </div>
        </div>
        <Terminal />
      </section>
      <section className="facts" aria-label="Quick facts about me">
        {FACTS.map((f) => <FactCard key={f.label} {...f} />)}
      </section>
      {featured && (
        <section className="panel featured" aria-labelledby="feat-title">
          <p className="week">Featured · {featured.week}{featured.team && <span className="team-badge">{featured.team}</span>}</p>
          <h2 id="feat-title">{featured.title}</h2>
          <p>{featured.summary}</p>
          <div className="tags">{featured.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          <div className="cta">
            <a className="btn" href={featured.live}>Try the live app</a>
            {featured.site && <a className="btn ghost" href={featured.site}>Project website</a>}
            <Link className="btn ghost" to={'/projects/' + featured.id}>Details</Link>
          </div>
        </section>
      )}
      <section className="stats" aria-label="At a glance">
        <StatCard value={PROJECTS.length} label="projects" />
        <StatCard value={techCount} label="technologies" />
        <StatCard value={COURSE_WEEKS} label="weeks of web programming" />
      </section>
    </>
  );
}
