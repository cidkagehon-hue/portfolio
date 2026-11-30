// Compiled from src/main.jsx (do not edit; edit the source)
// main.jsx: App with the routes (Week 13 Friday)
function App() {
    const [theme, toggle] = useTheme();
    return (React.createElement(HashRouter, null,
        React.createElement(Layout, { theme: theme, onToggle: toggle },
            React.createElement(Routes, null,
                React.createElement(Route, { path: "/", element: React.createElement(Home, null) }),
                React.createElement(Route, { path: "/about", element: React.createElement(About, null) }),
                React.createElement(Route, { path: "/projects", element: React.createElement(Projects, null) }),
                React.createElement(Route, { path: "/projects/:id", element: React.createElement(ProjectDetail, null) }),
                React.createElement(Route, { path: "/contact", element: React.createElement(Contact, null) }),
                React.createElement(Route, { path: "*", element: React.createElement(NotFound, null) })))));
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
