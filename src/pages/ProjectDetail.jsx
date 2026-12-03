// pages/ProjectDetail.jsx: /projects/:id read with useParams, Back with useNavigate(-1)
function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const p = PROJECTS.find((x) => x.id === id);
  usePageTitle(p ? p.title : 'Not found');
  if (!p) return <NotFound />;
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
