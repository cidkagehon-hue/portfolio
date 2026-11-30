// Compiled from src/components.jsx (do not edit; edit the source)
// components.jsx: shared hooks and small components (Weeks 11–12)
const { useState, useEffect, useRef } = React;
const { HashRouter, Routes, Route, NavLink, Link, useParams, useNavigate } = ReactRouterDOM;
// ---------- hooks ----------
function usePageTitle(title) {
    useEffect(() => { document.title = title + ' · Ankhaa'; }, [title]);
}
// useState that is saved to localStorage (useEffect runs after each change)
function useStoredState(key, initial) {
    const [value, setValue] = useState(() => {
        try {
            const v = localStorage.getItem(key);
            return v ? JSON.parse(v) : initial;
        }
        catch (e) {
            return initial;
        }
    });
    useEffect(() => { try {
        localStorage.setItem(key, JSON.stringify(value));
    }
    catch (e) { } }, [key, value]);
    return [value, setValue];
}
function useTheme() {
    const [theme, setTheme] = useStoredState('theme-v2', document.documentElement.dataset.theme || 'light');
    useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
    return [theme, () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))];
}
// ---------- small components (props) ----------
function SkillBar({ name, level }) {
    return (React.createElement("li", { className: "skill" },
        React.createElement("span", null, name),
        React.createElement("span", { className: "dots", "aria-label": level + ' out of 5' }, [1, 2, 3, 4, 5].map((n) => React.createElement("i", { key: n, className: n <= level ? 'on' : '' })))));
}
function Tag({ children, onRemove }) {
    return (React.createElement("span", { className: "tag" },
        children,
        onRemove && React.createElement("button", { type: "button", className: "tag-x", onClick: onRemove, "aria-label": 'Remove ' + children }, "\u00D7")));
}
function StatCard({ value, label }) {
    return React.createElement("div", { className: "stat" },
        React.createElement("strong", null, value),
        React.createElement("span", null, label));
}
function WeekBadge({ children }) { return React.createElement("span", { className: "week-badge" }, children); }
function ProjectCard({ id, title, tech, week, summary, liked, onLike }) {
    return (React.createElement("article", { className: "project" },
        React.createElement("p", { className: "week" }, week),
        React.createElement("h3", null,
            React.createElement(Link, { to: '/projects/' + id }, title)),
        React.createElement("p", null, summary),
        React.createElement("div", { className: "tags" }, tech.map((t) => React.createElement(Tag, { key: t }, t))),
        React.createElement("button", { className: liked ? 'like on' : 'like', "aria-pressed": liked, onClick: onLike }, liked ? '♥ Liked' : '♡ Like')));
}
function Initials({ name, photo, size }) {
    const letters = name.trim().split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase() || '?';
    return photo
        ? React.createElement("img", { className: "avatar", src: photo, alt: name + "'s photo", width: size, height: size })
        : React.createElement("span", { className: "avatar", style: { width: size, height: size }, "aria-hidden": "true" }, letters);
}
