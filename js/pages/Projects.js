// Compiled from src/pages/Projects.jsx (do not edit; edit the source)
// pages/Projects.jsx: grid of ProjectCard components, filter by tech (useState + .filter), likes, live GitHub repos
function GitHubRepos() {
    const [repos, setRepos] = useState([]);
    const [status, setStatus] = useState('loading');
    useEffect(() => {
        const ctrl = new AbortController();
        fetch('https://api.github.com/users/cidkagehon-hue/repos?sort=updated&per_page=10', { signal: ctrl.signal })
            .then((r) => { if (!r.ok)
            throw new Error('HTTP ' + r.status); return r.json(); })
            .then((data) => { setRepos(data); setStatus('ready'); })
            .catch((e) => { if (e.name !== 'AbortError')
            setStatus('error'); });
        return () => ctrl.abort();
    }, []);
    return (React.createElement("section", { className: "panel" },
        React.createElement("h2", null,
            "Live from GitHub ",
            React.createElement(WeekBadge, null, "Week 12 Fri \u00B7 useEffect")),
        status === 'loading' && React.createElement("p", { className: "muted" }, "Loading my repositories\u2026"),
        status === 'error' && React.createElement("p", { className: "muted" },
            "GitHub isn't answering right now. ",
            React.createElement("a", { href: GH }, "See my repositories on GitHub"),
            "."),
        status === 'ready' && (React.createElement("ul", { className: "repos" }, repos.map((r) => (React.createElement("li", { key: r.id },
            React.createElement("a", { href: r.html_url }, r.name),
            React.createElement("span", { className: "muted" },
                r.description || 'No description',
                " \u00B7 updated ",
                new Date(r.pushed_at).toLocaleDateString('en-GB')))))))));
}
function Projects() {
    usePageTitle('Projects');
    const [filter, setFilter] = useState('All');
    const [likes, setLikes] = useStoredState('likes', {});
    const filters = ['All', ...new Set(PROJECTS.flatMap((p) => p.tech))];
    const shown = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.tech.includes(filter));
    const toggleLike = (id) => setLikes((l) => ({ ...l, [id]: !l[id] }));
    const likedCount = Object.values(likes).filter(Boolean).length;
    return (React.createElement(React.Fragment, null,
        React.createElement("h1", null, "Projects"),
        React.createElement("p", { className: "lead" },
            shown.length,
            " of ",
            PROJECTS.length,
            " shown \u00B7 ",
            likedCount,
            " liked"),
        React.createElement("div", { className: "filters", role: "group", "aria-label": "Filter by technology" }, filters.map((f) => React.createElement("button", { key: f, "aria-pressed": filter === f, onClick: () => setFilter(f) }, f))),
        React.createElement("div", { className: "grid" }, shown.map((p) => React.createElement(ProjectCard, { key: p.id, ...p, liked: !!likes[p.id], onLike: () => toggleLike(p.id) }))),
        React.createElement(GitHubRepos, null)));
}
