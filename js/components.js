// Compiled from src/components.jsx (do not edit; edit the source)
const { useState, useEffect, useRef } = React;
const { HashRouter, Routes, Route, NavLink, Link, useParams, useNavigate } = ReactRouterDOM;
function usePageTitle(title) {
  useEffect(() => {
    document.title = title + " \xB7 Ankhaa";
  }, [title]);
}
function useStoredState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : initial;
    } catch (e) {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
    }
  }, [key, value]);
  return [value, setValue];
}
function useTheme() {
  const [theme, setTheme] = useStoredState("theme-v2", document.documentElement.dataset.theme || "light");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return [theme, () => setTheme((t) => t === "light" ? "dark" : "light")];
}
function SkillBar({ name, level }) {
  return /* @__PURE__ */ React.createElement("li", { className: "skill" }, /* @__PURE__ */ React.createElement("span", null, name), /* @__PURE__ */ React.createElement("span", { className: "dots", "aria-label": level + " out of 5" }, [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ React.createElement("i", { key: n, className: n <= level ? "on" : "" }))));
}
function Tag({ children, onRemove }) {
  return /* @__PURE__ */ React.createElement("span", { className: "tag" }, children, onRemove && /* @__PURE__ */ React.createElement("button", { type: "button", className: "tag-x", onClick: onRemove, "aria-label": "Remove " + children }, "\xD7"));
}
function StatCard({ value, label }) {
  return /* @__PURE__ */ React.createElement("div", { className: "stat" }, /* @__PURE__ */ React.createElement("strong", null, value), /* @__PURE__ */ React.createElement("span", null, label));
}
function WeekBadge({ children }) {
  return /* @__PURE__ */ React.createElement("span", { className: "week-badge" }, children);
}
function ProjectCard({ id, title, tech, week, team, summary, liked, onLike }) {
  return /* @__PURE__ */ React.createElement("article", { className: "project" }, /* @__PURE__ */ React.createElement("p", { className: "week" }, week, team && /* @__PURE__ */ React.createElement("span", { className: "team-badge" }, team)), /* @__PURE__ */ React.createElement("h3", null, /* @__PURE__ */ React.createElement(Link, { to: "/projects/" + id }, title)), /* @__PURE__ */ React.createElement("p", null, summary), /* @__PURE__ */ React.createElement("div", { className: "tags" }, tech.map((t) => /* @__PURE__ */ React.createElement(Tag, { key: t }, t))), /* @__PURE__ */ React.createElement("button", { className: liked ? "like on" : "like", "aria-pressed": liked, onClick: onLike }, liked ? "\u2665 Liked" : "\u2661 Like"));
}
function Initials({ name, photo, size }) {
  const letters = name.trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "?";
  return photo ? /* @__PURE__ */ React.createElement("img", { className: "avatar", src: photo, alt: name + "'s photo", width: size, height: size }) : /* @__PURE__ */ React.createElement("span", { className: "avatar", style: { width: size, height: size }, "aria-hidden": "true" }, letters);
}
function FactCard({ icon, label, value }) {
  return /* @__PURE__ */ React.createElement("div", { className: "fact" }, /* @__PURE__ */ React.createElement("span", { className: "fact-icon", "aria-hidden": "true" }, icon), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("small", null, label), /* @__PURE__ */ React.createElement("strong", null, value)));
}
