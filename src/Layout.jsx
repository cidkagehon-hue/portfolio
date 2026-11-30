// Layout.jsx: shared NavBar + Footer for every page (Week 13 Friday)
function Layout({ children, theme, onToggle }) {
  const cls = ({ isActive }) => (isActive ? 'active' : undefined);
  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <header className="top">
        <Link to="/" className="brand">Ankhaa</Link>
        <nav aria-label="Main">
          <NavLink to="/" end className={cls}>Home</NavLink>
          <NavLink to="/about" className={cls}>About</NavLink>
          <NavLink to="/projects" className={cls}>Projects</NavLink>
          <NavLink to="/contact" className={cls}>Contact</NavLink>
        </nav>
        <button className="theme" onClick={onToggle} aria-label={'Switch to ' + (theme === 'light' ? 'dark' : 'light') + ' theme'}>
          {theme === 'light' ? '☾' : '☀'}
        </button>
      </header>
      <main id="main" tabIndex="-1">{children}</main>
      <footer>© 2026 Ankhaa · <a href={GH}>GitHub</a> · <a href={HUB}>Homework hub</a></footer>
    </>
  );
}
