// Compiled from src/pages/ProjectDetail.jsx (do not edit; edit the source)
// pages/ProjectDetail.jsx: /projects/:id read with useParams, Back with useNavigate(-1)
function ProjectDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const p = PROJECTS.find((x) => x.id === id);
    usePageTitle(p ? p.title : 'Not found');
    if (!p)
        return React.createElement(NotFound, null);
    const i = PROJECTS.indexOf(p);
    const next = PROJECTS[(i + 1) % PROJECTS.length];
    return (React.createElement("article", { className: "panel" },
        React.createElement("p", { className: "week" }, p.week),
        React.createElement("h1", null, p.title),
        React.createElement("p", { className: "lead" }, p.summary),
        React.createElement("p", null, p.details),
        React.createElement("div", { className: "tags" }, p.tech.map((t) => React.createElement(Tag, { key: t }, t))),
        React.createElement("div", { className: "cta" },
            React.createElement("a", { className: "btn", href: p.live }, "Open live site"),
            React.createElement("a", { className: "btn ghost", href: p.repo }, "Source code"),
            React.createElement("button", { className: "btn ghost", onClick: () => navigate(-1) }, "\u2190 Back"),
            React.createElement(Link, { className: "btn ghost", to: '/projects/' + next.id },
                "Next: ",
                next.title,
                " \u2192"))));
}
