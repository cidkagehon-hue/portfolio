// pages/Projects.jsx: grid of ProjectCard components, filter by tech (useState + .filter), likes, live GitHub repos
function GitHubRepos() {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('loading');
  useEffect(() => {
    const ctrl = new AbortController();
    fetch('https://api.github.com/users/cidkagehon-hue/repos?sort=updated&per_page=10', { signal: ctrl.signal })
      .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then((data) => { setRepos(data); setStatus('ready'); })
      .catch((e) => { if (e.name !== 'AbortError') setStatus('error'); });
    return () => ctrl.abort();
  }, []);
  return (
    <section className="panel">
      <h2>Live from GitHub <WeekBadge>Week 12 Fri · useEffect</WeekBadge></h2>
      {status === 'loading' && <p className="muted">Loading my repositories…</p>}
      {status === 'error' && <p className="muted">GitHub isn't answering right now. <a href={GH}>See my repositories on GitHub</a>.</p>}
      {status === 'ready' && (
        <ul className="repos">
          {repos.map((r) => (
            <li key={r.id}><a href={r.html_url}>{r.name}</a><span className="muted">{r.description || 'No description'} · updated {new Date(r.pushed_at).toLocaleDateString('en-GB')}</span></li>
          ))}
        </ul>
      )}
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
