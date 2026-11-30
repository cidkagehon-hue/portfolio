// Compiled from src/pages/NotFound.jsx (do not edit; edit the source)
// pages/NotFound.jsx: the "*" route for unknown addresses
function NotFound() {
    usePageTitle('Page not found');
    return (React.createElement("section", { className: "panel" },
        React.createElement("h1", null, "404 \u00B7 Page not found"),
        React.createElement("p", { className: "lead" }, "That page doesn't exist."),
        React.createElement(Link, { className: "btn", to: "/" }, "Back home")));
}
