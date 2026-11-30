// Compiled from src/app.jsx (JSX -> React.createElement) so the browser needs no Babel.
"use strict";
// Ankhaa's portfolio — React (components + props, useState, useEffect, controlled forms, React Router)
const { useState, useEffect } = React;
const { HashRouter, Routes, Route, NavLink, Link, useParams, useNavigate } = ReactRouterDOM;
const HUB = 'https://cidkagehon-hue.github.io/homework-site/';
const GH = 'https://github.com/cidkagehon-hue';
const projects = [
    { id: 'homework-hub', title: 'Homework Hub', tech: ['HTML', 'CSS', 'JavaScript'], week: 'Weeks 2–13',
        summary: 'The site that collects every Web Programming assignment, generated from my folders by a small shell script.',
        live: HUB, repo: GH + '/homework-site' },
    { id: 'book-search', title: 'Book Search App', tech: ['JavaScript', 'API'], week: 'Week 7 & 10',
        summary: 'Searches the Open Library API and shows covers, authors and years, with loading and error states.',
        live: 'https://cidkagehon-hue.github.io/webpro-book-search/', repo: GH + '/webpro-book-search' },
    { id: 'weather', title: 'Weather Dashboard', tech: ['React', 'API'], week: 'Week 12',
        summary: 'Looks up any city with Open-Meteo using useEffect, with abortable requests and friendly errors.',
        live: HUB + 'week12-2/task-1.html', repo: GH + '/homework-site/tree/main/week12-2' },
    { id: 'student-card', title: 'Student Profile Card', tech: ['React'], week: 'Week 11',
        summary: 'Task 11-A: a StudentProfileCard component with five props, built as its own project.',
        live: 'https://cidkagehon-hue.github.io/task11/', repo: GH + '/task11' },
    { id: 'router-demos', title: 'React Router Demos', tech: ['React'], week: 'Week 13',
        summary: 'Eight small demos: routes, links, URL params, nested layouts, query strings and a protected page.',
        live: HUB + 'week13-2/task-3.html', repo: GH + '/homework-site/tree/main/week13-2' },
    { id: 'a11y-audit', title: 'Accessibility & Performance Audits', tech: ['HTML', 'CSS'], week: 'Week 9',
        summary: 'Lighthouse audits of my own pages: accessibility 96 → 100 and performance 69 → 100.',
        live: HUB + 'week9-1/task-1.html', repo: GH + '/homework-site/tree/main/week9-1' },
];
const skills = [
    { name: 'HTML', level: 4 }, { name: 'CSS', level: 4 }, { name: 'JavaScript', level: 3 },
    { name: 'React', level: 3 }, { name: 'Git & GitHub', level: 3 }, { name: 'Web security basics', level: 2 },
];
// ---------- hooks ----------
function usePageTitle(title) {
    useEffect(() => { document.title = title + ' · Ankhaa'; }, [title]);
}
function useTheme() {
    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem('theme') || 'light';
        }
        catch (e) {
            return 'light';
        }
    });
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        try {
            localStorage.setItem('theme', theme);
        }
        catch (e) { }
    }, [theme]);
    return [theme, () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))];
}
// ---------- small components (props) ----------
function SkillBar({ name, level }) {
    return (React.createElement("li", { className: "skill" },
        React.createElement("span", null, name),
        React.createElement("span", { className: "dots", "aria-label": level + ' out of 5' }, [1, 2, 3, 4, 5].map((n) => React.createElement("i", { key: n, className: n <= level ? 'on' : '' })))));
}
function Tag({ children }) { return React.createElement("span", { className: "tag" }, children); }
function ProjectCard({ id, title, tech, week, summary, liked, onLike }) {
    return (React.createElement("article", { className: "project" },
        React.createElement("p", { className: "week" }, week),
        React.createElement("h3", null,
            React.createElement(Link, { to: '/projects/' + id }, title)),
        React.createElement("p", null, summary),
        React.createElement("div", { className: "tags" }, tech.map((t) => React.createElement(Tag, { key: t }, t))),
        React.createElement("button", { className: liked ? 'like on' : 'like', "aria-pressed": liked, onClick: onLike }, liked ? '♥ Liked' : '♡ Like')));
}
// ---------- pages ----------
function Home() {
    usePageTitle('Home');
    return (React.createElement(React.Fragment, null,
        React.createElement("section", { className: "hero" },
            React.createElement("p", { className: "eyebrow" }, "Computer science student \u00B7 Gachon University"),
            React.createElement("h1", null, "Hi, I'm Ankhaa."),
            React.createElement("p", { className: "lead" }, "I'm learning to build for the web, with a special interest in cybersecurity and how sites work under the hood. This page collects what I built in Web Programming (K0126002)."),
            React.createElement("div", { className: "cta" },
                React.createElement(Link, { className: "btn", to: "/projects" }, "See my projects"),
                React.createElement("a", { className: "btn ghost", href: HUB }, "Homework hub"))),
        React.createElement("section", { className: "panel" },
            React.createElement("h2", null, "Skills"),
            React.createElement("ul", { className: "skills" }, skills.map((s) => React.createElement(SkillBar, { key: s.name, ...s })))),
        React.createElement("section", { className: "panel" },
            React.createElement("h2", null, "What this page uses"),
            React.createElement("ul", { className: "learned" },
                React.createElement("li", null,
                    React.createElement("strong", null, "Week 10"),
                    " \u00B7 Git, GitHub and GitHub Pages: this site is its own repository."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Week 11"),
                    " \u00B7 Components and props: ",
                    React.createElement("code", null, "ProjectCard"),
                    ", ",
                    React.createElement("code", null, "SkillBar"),
                    ", ",
                    React.createElement("code", null, "Tag"),
                    "."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Week 12"),
                    " \u00B7 ",
                    React.createElement("code", null, "useState"),
                    " for likes, filters and the theme; ",
                    React.createElement("code", null, "useEffect"),
                    " for the page title, saving the theme and loading my GitHub repos."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Week 13"),
                    " \u00B7 A controlled contact form with validation, and React Router pages with a 404.")))));
}
function Projects() {
    usePageTitle('Projects');
    const [filter, setFilter] = useState('All');
    const [likes, setLikes] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('likes')) || {};
        }
        catch (e) {
            return {};
        }
    });
    useEffect(() => { try {
        localStorage.setItem('likes', JSON.stringify(likes));
    }
    catch (e) { } }, [likes]);
    const filters = ['All', 'HTML', 'CSS', 'JavaScript', 'React', 'API'];
    const shown = filter === 'All' ? projects : projects.filter((p) => p.tech.includes(filter));
    const toggleLike = (id) => setLikes((l) => ({ ...l, [id]: !l[id] }));
    const likedCount = Object.values(likes).filter(Boolean).length;
    return (React.createElement(React.Fragment, null,
        React.createElement("h1", null, "Projects"),
        React.createElement("p", { className: "lead" },
            shown.length,
            " of ",
            projects.length,
            " shown \u00B7 ",
            likedCount,
            " liked"),
        React.createElement("div", { className: "filters", role: "group", "aria-label": "Filter by technology" }, filters.map((f) => React.createElement("button", { key: f, "aria-pressed": filter === f, onClick: () => setFilter(f) }, f))),
        React.createElement("div", { className: "grid" }, shown.map((p) => React.createElement(ProjectCard, { key: p.id, ...p, liked: !!likes[p.id], onLike: () => toggleLike(p.id) }))),
        React.createElement(GitHubRepos, null)));
}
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
        React.createElement("h2", null, "Live from GitHub"),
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
function ProjectDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const p = projects.find((x) => x.id === id);
    usePageTitle(p ? p.title : 'Not found');
    if (!p)
        return React.createElement(NotFound, null);
    return (React.createElement("article", { className: "panel" },
        React.createElement("p", { className: "week" }, p.week),
        React.createElement("h1", null, p.title),
        React.createElement("p", { className: "lead" }, p.summary),
        React.createElement("div", { className: "tags" }, p.tech.map((t) => React.createElement(Tag, { key: t }, t))),
        React.createElement("div", { className: "cta" },
            React.createElement("a", { className: "btn", href: p.live }, "Open live site"),
            React.createElement("a", { className: "btn ghost", href: p.repo }, "Source code"),
            React.createElement("button", { className: "btn ghost", onClick: () => navigate(-1) }, "Back"))));
}
const EMPTY = { name: '', email: '', topic: 'project', message: '' };
function Contact() {
    usePageTitle('Contact');
    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState('');
    const MAX = 300;
    function handleChange(e) {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: name === 'message' ? value.slice(0, MAX) : value }));
        if (errors[name])
            setErrors((x) => ({ ...x, [name]: undefined }));
    }
    function handleSubmit(e) {
        e.preventDefault();
        const errs = {};
        if (!form.name.trim())
            errs.name = 'Please enter your name.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
            errs.email = 'Please enter a valid email address.';
        if (form.message.trim().length < 10)
            errs.message = 'Please write at least 10 characters.';
        setErrors(errs);
        if (Object.keys(errs).length)
            return;
        setSent(form.name.trim());
        setForm(EMPTY);
    }
    const a11y = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? k + '-err' : undefined });
    return (React.createElement(React.Fragment, null,
        React.createElement("h1", null, "Contact"),
        React.createElement("p", { className: "lead" }, "Questions about a project? Send me a note. (Demo form: messages stay in your browser.)"),
        React.createElement("form", { className: "panel form", onSubmit: handleSubmit, noValidate: true },
            React.createElement("label", { htmlFor: "name" }, "Name"),
            React.createElement("input", { id: "name", name: "name", value: form.name, onChange: handleChange, autoComplete: "name", ...a11y('name') }),
            errors.name && React.createElement("p", { className: "err", id: "name-err" }, errors.name),
            React.createElement("label", { htmlFor: "email" }, "Email"),
            React.createElement("input", { id: "email", name: "email", type: "email", value: form.email, onChange: handleChange, autoComplete: "email", ...a11y('email') }),
            errors.email && React.createElement("p", { className: "err", id: "email-err" }, errors.email),
            React.createElement("label", { htmlFor: "topic" }, "Topic"),
            React.createElement("select", { id: "topic", name: "topic", value: form.topic, onChange: handleChange },
                React.createElement("option", { value: "project" }, "A project"),
                React.createElement("option", { value: "study" }, "Studying together"),
                React.createElement("option", { value: "other" }, "Something else")),
            React.createElement("label", { htmlFor: "message" },
                "Message ",
                React.createElement("span", { className: "muted" },
                    "(",
                    form.message.length,
                    "/",
                    MAX,
                    ")")),
            React.createElement("textarea", { id: "message", name: "message", rows: "5", value: form.message, onChange: handleChange, ...a11y('message') }),
            errors.message && React.createElement("p", { className: "err", id: "message-err" }, errors.message),
            React.createElement("button", { className: "btn", type: "submit" }, "Send")),
        sent && React.createElement("p", { className: "panel thanks", role: "status" },
            "Thanks, ",
            sent,
            "! Your message was received.")));
}
function NotFound() {
    usePageTitle('Page not found');
    return (React.createElement("section", { className: "panel" },
        React.createElement("h1", null, "404 \u00B7 Page not found"),
        React.createElement("p", { className: "lead" }, "That page doesn't exist."),
        React.createElement(Link, { className: "btn", to: "/" }, "Back home")));
}
function Layout({ children, theme, onToggle }) {
    const cls = ({ isActive }) => (isActive ? 'active' : undefined);
    return (React.createElement(React.Fragment, null,
        React.createElement("a", { className: "skip", href: "#main" }, "Skip to main content"),
        React.createElement("header", { className: "top" },
            React.createElement(Link, { to: "/", className: "brand" }, "Ankhaa"),
            React.createElement("nav", { "aria-label": "Main" },
                React.createElement(NavLink, { to: "/", end: true, className: cls }, "Home"),
                React.createElement(NavLink, { to: "/projects", className: cls }, "Projects"),
                React.createElement(NavLink, { to: "/contact", className: cls }, "Contact")),
            React.createElement("button", { className: "theme", onClick: onToggle, "aria-label": 'Switch to ' + (theme === 'light' ? 'dark' : 'light') + ' theme' }, theme === 'light' ? '☾' : '☀')),
        React.createElement("main", { id: "main", tabIndex: "-1" }, children),
        React.createElement("footer", null,
            "\u00A9 2026 Ankhaa \u00B7 ",
            React.createElement("a", { href: GH }, "GitHub"),
            " \u00B7 ",
            React.createElement("a", { href: HUB }, "Homework hub"))));
}
function App() {
    const [theme, toggle] = useTheme();
    return (React.createElement(HashRouter, null,
        React.createElement(Layout, { theme: theme, onToggle: toggle },
            React.createElement(Routes, null,
                React.createElement(Route, { path: "/", element: React.createElement(Home, null) }),
                React.createElement(Route, { path: "/projects", element: React.createElement(Projects, null) }),
                React.createElement(Route, { path: "/projects/:id", element: React.createElement(ProjectDetail, null) }),
                React.createElement(Route, { path: "/contact", element: React.createElement(Contact, null) }),
                React.createElement(Route, { path: "*", element: React.createElement(NotFound, null) })))));
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
