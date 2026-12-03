// Compiled from src/pages/Projects.jsx (do not edit; edit the source)
function GitHubRepos() {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    const ctrl = new AbortController();
    fetch("https://api.github.com/users/cidkagehon-hue/repos?sort=updated&per_page=10", { signal: ctrl.signal }).then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then((data) => {
      setRepos(data);
      setStatus("ready");
    }).catch((e) => {
      if (e.name !== "AbortError") setStatus("error");
    });
    return () => ctrl.abort();
  }, []);
  return /* @__PURE__ */ React.createElement("section", { className: "panel" }, /* @__PURE__ */ React.createElement("h2", null, "Live from GitHub"), status === "loading" && /* @__PURE__ */ React.createElement("p", { className: "muted" }, "Loading my repositories\u2026"), status === "error" && /* @__PURE__ */ React.createElement("p", { className: "muted" }, "GitHub isn't answering right now. ", /* @__PURE__ */ React.createElement("a", { href: GH }, "See my repositories on GitHub"), "."), status === "ready" && /* @__PURE__ */ React.createElement("ul", { className: "repos" }, repos.map((r) => /* @__PURE__ */ React.createElement("li", { key: r.id }, /* @__PURE__ */ React.createElement("a", { href: r.html_url }, r.name), /* @__PURE__ */ React.createElement("span", { className: "muted" }, r.description || "No description", " \xB7 updated ", new Date(r.pushed_at).toLocaleDateString("en-GB"))))));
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
