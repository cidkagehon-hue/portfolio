// Compiled from src/Layout.jsx (do not edit; edit the source)
// Layout.jsx: shared NavBar + Footer for every page (Week 13 Friday)
function Layout({ children, theme, onToggle }) {
    const cls = ({ isActive }) => (isActive ? 'active' : undefined);
    return (React.createElement(React.Fragment, null,
        React.createElement("a", { className: "skip", href: "#main" }, "Skip to main content"),
        React.createElement("header", { className: "top" },
            React.createElement(Link, { to: "/", className: "brand" }, "Ankhaa"),
            React.createElement("nav", { "aria-label": "Main" },
                React.createElement(NavLink, { to: "/", end: true, className: cls }, "Home"),
                React.createElement(NavLink, { to: "/about", className: cls }, "About"),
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
