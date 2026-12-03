// Compiled from src/pages/ProjectDetail.jsx (do not edit; edit the source)
function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const p = PROJECTS.find((x) => x.id === id);
  usePageTitle(p ? p.title : "Not found");
  if (!p) return /* @__PURE__ */ React.createElement(NotFound, null);
  const i = PROJECTS.indexOf(p);
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  return /* @__PURE__ */ React.createElement("article", { className: "panel" }, /* @__PURE__ */ React.createElement("p", { className: "week" }, p.week, p.team && /* @__PURE__ */ React.createElement("span", { className: "team-badge" }, p.team)), /* @__PURE__ */ React.createElement("h1", null, p.title), /* @__PURE__ */ React.createElement("p", { className: "lead" }, p.summary), /* @__PURE__ */ React.createElement("p", null, p.details), /* @__PURE__ */ React.createElement("div", { className: "tags" }, p.tech.map((t) => /* @__PURE__ */ React.createElement(Tag, { key: t }, t))), /* @__PURE__ */ React.createElement("div", { className: "cta" }, /* @__PURE__ */ React.createElement("a", { className: "btn", href: p.live }, "Open live site"), p.site && /* @__PURE__ */ React.createElement("a", { className: "btn ghost", href: p.site }, "Project website"), /* @__PURE__ */ React.createElement("a", { className: "btn ghost", href: p.repo }, "Source code"), /* @__PURE__ */ React.createElement("button", { className: "btn ghost", onClick: () => navigate(-1) }, "\u2190 Back"), /* @__PURE__ */ React.createElement(Link, { className: "btn ghost", to: "/projects/" + next.id }, "Next: ", next.title, " \u2192")));
}
