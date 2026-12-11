// pages/ProjectDetail.jsx: /projects/:id read with useParams, Back with useNavigate(-1)
// Week 14 Monday homework: /projects/:name for a GitHub repo shows the repo info and its last 3 commits

function RepoDetail({ name }) {
  const navigate = useNavigate();
  const base = GH_API + '/repos/' + GH_USER + '/' + encodeURIComponent(name);
  const { data: repo, loading, error } = useFetch(base);
  const { data: commits, loading: cLoading, error: cError } = useFetch(base + '/commits?per_page=3');
  if (loading) return <p className="muted">Loading {name}…</p>;
  if (error) return (
    <article className="panel">
      <h1>{name}</h1>
      <p className="err">{error}</p>
      <button className="btn ghost" onClick={() => navigate('/projects')}>← All projects</button>
    </article>
  );
  return (
    <article className="panel">
      <p className="week">GitHub repository · {repo.language || 'No language'}</p>
      <h1>{repo.name}</h1>
      <p className="lead">{repo.description || 'No description yet.'}</p>
      {repo.topics && repo.topics.length > 0 && <div className="tags">{repo.topics.map((t) => <Tag key={t}>{t}</Tag>)}</div>}
      <div className="stats">
        <StatCard value={repo.stargazers_count} label="stars" />
        <StatCard value={repo.forks_count} label="forks" />
        <StatCard value={new Date(repo.pushed_at).toLocaleDateString('en-GB')} label="last push" />
      </div>
      <h2>Last 3 commits</h2>
      {cLoading && <p className="muted">Loading commits…</p>}
      {cError && <p className="err">{cError}</p>}
      {commits && (
        <ul className="repos">
          {commits.map((c) => (
            <li key={c.sha}>
              <a href={c.html_url}><code>{c.sha.slice(0, 7)}</code> {c.commit.message.split('\n')[0]}</a>
              <span className="muted">{c.commit.author.name} · {new Date(c.commit.author.date).toLocaleString('en-GB')}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="cta">
        <a className="btn" href={repo.html_url}>Open on GitHub</a>
        {repo.homepage && <a className="btn ghost" href={repo.homepage}>Live demo</a>}
        <button className="btn ghost" onClick={() => navigate(-1)}>← Back</button>
      </div>
    </article>
  );
}

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const p = PROJECTS.find((x) => x.id === id);
  usePageTitle(p ? p.title : id);
  if (!p) return <RepoDetail name={id} />; // not one of my featured projects, so it is a GitHub repo name
  const i = PROJECTS.indexOf(p);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  return (
    <article className="panel">
      <p className="week">{p.week}{p.team && <span className="team-badge">{p.team}</span>}</p>
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>
      <p>{p.details}</p>
      <div className="tags">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      <div className="cta">
        <a className="btn" href={p.live}>Open live site</a>
        {p.site && <a className="btn ghost" href={p.site}>Project website</a>}
        <a className="btn ghost" href={p.repo}>Source code</a>
        <button className="btn ghost" onClick={() => navigate(-1)}>← Back</button>
        <Link className="btn ghost" to={'/projects/' + next.id}>Next: {next.title} →</Link>
      </div>
    </article>
  );
}
