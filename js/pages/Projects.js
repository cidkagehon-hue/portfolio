// Compiled from src/pages/Projects.jsx (do not edit; edit the source)
function RepoCard({ repo }) {
  return /* @__PURE__ */ React.createElement("article", { className: "project" }, /* @__PURE__ */ React.createElement("p", { className: "week" }, repo.language || "No language"), /* @__PURE__ */ React.createElement("h3", null, /* @__PURE__ */ React.createElement(Link, { to: "/projects/" + repo.name }, repo.name)), /* @__PURE__ */ React.createElement("p", null, repo.description || "No description yet."), repo.topics && repo.topics.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "tags" }, repo.topics.map((t) => /* @__PURE__ */ React.createElement(Tag, { key: t }, t))), /* @__PURE__ */ React.createElement("p", { className: "repo-stats" }, /* @__PURE__ */ React.createElement("span", { title: "Stars" }, "\u2605 ", repo.stargazers_count), " ", /* @__PURE__ */ React.createElement("span", { title: "Forks" }, "\u2442 ", repo.forks_count)), /* @__PURE__ */ React.createElement("div", { className: "cta small" }, /* @__PURE__ */ React.createElement("a", { href: repo.html_url }, "GitHub \u2197"), repo.homepage && /* @__PURE__ */ React.createElement("a", { href: repo.homepage }, "Live demo \u2197"), /* @__PURE__ */ React.createElement(Link, { to: "/projects/" + repo.name }, "Details \u2192")));
}
function GitHubRepos() {
  const { data: repos, loading, error } = useFetch(GH_API + "/users/" + GH_USER + "/repos?sort=updated&per_page=10");
  const [lang, setLang] = useState("All");
  if (loading) return /* @__PURE__ */ React.createElement("section", { className: "panel" }, /* @__PURE__ */ React.createElement("h2", null, "Live from GitHub"), /* @__PURE__ */ React.createElement("p", { className: "muted" }, "Loading my repositories\u2026"));
  if (error) return /* @__PURE__ */ React.createElement("section", { className: "panel" }, /* @__PURE__ */ React.createElement("h2", null, "Live from GitHub"), /* @__PURE__ */ React.createElement("p", { className: "err" }, error), /* @__PURE__ */ React.createElement("p", { className: "muted" }, /* @__PURE__ */ React.createElement("a", { href: GH }, "See my repositories on GitHub"), "."));
  const langs = ["All", ...new Set(repos.map((r) => r.language).filter(Boolean))];
  const shown = lang === "All" ? repos : repos.filter((r) => r.language === lang);
  return /* @__PURE__ */ React.createElement("section", { className: "panel", "aria-labelledby": "gh-title" }, /* @__PURE__ */ React.createElement("h2", { id: "gh-title" }, "Live from GitHub"), /* @__PURE__ */ React.createElement("p", { className: "muted" }, "My ", repos.length, " most recently updated repositories, loaded from api.github.com. Click a card to see its latest commits."), /* @__PURE__ */ React.createElement("div", { className: "filters", role: "group", "aria-label": "Filter repositories by language" }, langs.map((l) => /* @__PURE__ */ React.createElement("button", { key: l, "aria-pressed": lang === l, onClick: () => setLang(l) }, l))), /* @__PURE__ */ React.createElement("div", { className: "grid" }, shown.map((r) => /* @__PURE__ */ React.createElement(RepoCard, { key: r.id, repo: r }))));
}
function Projects() {
  usePageTitle("Projects");
  const [filter, setFilter] = useState("All");
  const [likes, setLikes] = useStoredState("likes", {});
  const filters = ["All", ...new Set(PROJECTS.flatMap((p) => p.tech))];
  const shown = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.tech.includes(filter));
  const toggleLike = (id) => setLikes((l) => ({ ...l, [id]: !l[id] }));
  const likedCount = Object.values(likes).filter(Boolean).length;
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h1", null, "Projects"), /* @__PURE__ */ React.createElement("p", { className: "lead" }, shown.length, " of ", PROJECTS.length, " shown \xB7 ", likedCount, " liked"), /* @__PURE__ */ React.createElement("div", { className: "filters", role: "group", "aria-label": "Filter by technology" }, filters.map((f) => /* @__PURE__ */ React.createElement("button", { key: f, "aria-pressed": filter === f, onClick: () => setFilter(f) }, f))), /* @__PURE__ */ React.createElement("div", { className: "grid" }, shown.map((p) => /* @__PURE__ */ React.createElement(ProjectCard, { key: p.id, ...p, liked: !!likes[p.id], onLike: () => toggleLike(p.id) }))), /* @__PURE__ */ React.createElement(GitHubRepos, null));
}
