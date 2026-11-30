// pages/NotFound.jsx: the "*" route for unknown addresses
function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="panel">
      <h1>404 · Page not found</h1>
      <p className="lead">That page doesn't exist.</p>
      <Link className="btn" to="/">Back home</Link>
    </section>
  );
}
