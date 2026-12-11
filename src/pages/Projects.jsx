// pages/Projects.jsx: grid of ProjectCard components, filter by tech (useState + .filter), likes, and my live GitHub repos with a language filter
// Week 14 Monday homework: the GitHub part of this page uses the real GitHub API through my useFetch hook
function RepoCard({ repo }) {
  return (
    <article className="project">
      <p className="week">{repo.language || 'No language'}</p>
      <h3><Link to={'/projects/' + repo.name}>{repo.name}</Link></h3>
      <p>{repo.description || 'No description yet.'}</p>
      {repo.topics && repo.topics.length > 0 && <div className="tags">{repo.topics.map((t) => <Tag key={t}>{t}</Tag>)}</div>}
      <p className="repo-stats"><span title="Stars">★ {repo.stargazers_count}</span> <span title="Forks">⑂ {repo.forks_count}</span></p>
      <div className="cta small">
        <a href={repo.html_url}>GitHub ↗</a>
        {repo.homepage && <a href={repo.homepage}>Live demo ↗</a>}
        <Link to={'/projects/' + repo.name}>Details →</Link>
      </div>
    </article>
  );
}

function GitHubRepos() {
  const { data: repos, loading, error } = useFetch(GH_API + '/users/' + GH_USER + '/repos?sort=updated&per_page=10');
  const [lang, setLang] = useState('All');
  if (loading) return <section className="panel"><h2>Live from GitHub</h2><p className="muted">Loading my repositories…</p></section>;
  if (error) return <section className="panel"><h2>Live from GitHub</h2><p className="err">{error}</p><p className="muted"><a href={GH}>See my repositories on GitHub</a>.</p></section>;
  const langs = ['All', ...new Set(repos.map((r) => r.language).filter(Boolean))];
  const shown = lang === 'All' ? repos : repos.filter((r) => r.language === lang);
  return (
    <section className="panel" aria-labelledby="gh-title">
      <h2 id="gh-title">Live from GitHub</h2>
      <p className="muted">My {repos.length} most recently updated repositories, loaded from api.github.com. Click a card to see its latest commits.</p>
      <div className="filters" role="group" aria-label="Filter repositories by language">
        {langs.map((l) => <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l}</button>)}
      </div>
      <div className="grid">{shown.map((r) => <RepoCard key={r.id} repo={r} />)}</div>
    </section>
  );
}

function Projects() {
  usePageTitle('Projects');
  const [filter, setFilter] = useState('All');
  const [likes, setLikes] = useStoredState('likes', {});
  const filters = ['All', ...new Set(PROJECTS.flatMap((p) => p.tech))];
  const shown = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.tech.includes(filter));
  const toggleLike = (id) => setLikes((l) => ({ ...l, [id]: !l[id] }));
  const likedCount = Object.values(likes).filter(Boolean).length;

  return (
    <>
      <h1>Projects</h1>
      <p className="lead">{shown.length} of {PROJECTS.length} shown · {likedCount} liked</p>
      <div className="filters" role="group" aria-label="Filter by technology">
        {filters.map((f) => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}
      </div>
      <div className="grid">
        {shown.map((p) => <ProjectCard key={p.id} {...p} liked={!!likes[p.id]} onLike={() => toggleLike(p.id)} />)}
      </div>
      <GitHubRepos />
    </>
  );
}
