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
    try { return localStorage.getItem('theme') || 'light'; } catch (e) { return 'light'; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))];
}

// ---------- small components (props) ----------
function SkillBar({ name, level }) {
  return (
    <li className="skill">
      <span>{name}</span>
      <span className="dots" aria-label={level + ' out of 5'}>
        {[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= level ? 'on' : ''} />)}
      </span>
    </li>
  );
}

function Tag({ children }) { return <span className="tag">{children}</span>; }

function ProjectCard({ id, title, tech, week, summary, liked, onLike }) {
  return (
    <article className="project">
      <p className="week">{week}</p>
      <h3><Link to={'/projects/' + id}>{title}</Link></h3>
      <p>{summary}</p>
      <div className="tags">{tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      <button className={liked ? 'like on' : 'like'} aria-pressed={liked} onClick={onLike}>
        {liked ? '♥ Liked' : '♡ Like'}
      </button>
    </article>
  );
}

// ---------- pages ----------
function Home() {
  usePageTitle('Home');
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Computer science student · Gachon University</p>
        <h1>Hi, I'm Ankhaa.</h1>
        <p className="lead">I'm learning to build for the web, with a special interest in cybersecurity and how sites work under the hood. This page collects what I built in Web Programming (K0126002).</p>
        <div className="cta">
          <Link className="btn" to="/projects">See my projects</Link>
          <a className="btn ghost" href={HUB}>Homework hub</a>
        </div>
      </section>
      <section className="panel">
        <h2>Skills</h2>
        <ul className="skills">{skills.map((s) => <SkillBar key={s.name} {...s} />)}</ul>
      </section>
      <section className="panel">
        <h2>What this page uses</h2>
        <ul className="learned">
          <li><strong>Week 10</strong> · Git, GitHub and GitHub Pages: this site is its own repository.</li>
          <li><strong>Week 11</strong> · Components and props: <code>ProjectCard</code>, <code>SkillBar</code>, <code>Tag</code>.</li>
          <li><strong>Week 12</strong> · <code>useState</code> for likes, filters and the theme; <code>useEffect</code> for the page title, saving the theme and loading my GitHub repos.</li>
          <li><strong>Week 13</strong> · A controlled contact form with validation, and React Router pages with a 404.</li>
        </ul>
      </section>
    </>
  );
}

function Projects() {
  usePageTitle('Projects');
  const [filter, setFilter] = useState('All');
  const [likes, setLikes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('likes')) || {}; } catch (e) { return {}; }
  });
  useEffect(() => { try { localStorage.setItem('likes', JSON.stringify(likes)); } catch (e) {} }, [likes]);

  const filters = ['All', 'HTML', 'CSS', 'JavaScript', 'React', 'API'];
  const shown = filter === 'All' ? projects : projects.filter((p) => p.tech.includes(filter));
  const toggleLike = (id) => setLikes((l) => ({ ...l, [id]: !l[id] }));
  const likedCount = Object.values(likes).filter(Boolean).length;

  return (
    <>
      <h1>Projects</h1>
      <p className="lead">{shown.length} of {projects.length} shown · {likedCount} liked</p>
      <div className="filters" role="group" aria-label="Filter by technology">
        {filters.map((f) => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}
      </div>
      <div className="grid">
        {shown.map((p) => <ProjectCard key={p.id} {...p} liked={!!likes[p.id]} onLike={() => toggleLike(p.id)} />)}
      </div>
      <GitHubRepos />
    </>
  );
}

function GitHubRepos() {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('loading');
  useEffect(() => {
    const ctrl = new AbortController();
    fetch('https://api.github.com/users/cidkagehon-hue/repos?sort=updated&per_page=10', { signal: ctrl.signal })
      .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then((data) => { setRepos(data); setStatus('ready'); })
      .catch((e) => { if (e.name !== 'AbortError') setStatus('error'); });
    return () => ctrl.abort();
  }, []);
  return (
    <section className="panel">
      <h2>Live from GitHub</h2>
      {status === 'loading' && <p className="muted">Loading my repositories…</p>}
      {status === 'error' && <p className="muted">GitHub isn't answering right now. <a href={GH}>See my repositories on GitHub</a>.</p>}
      {status === 'ready' && (
        <ul className="repos">
          {repos.map((r) => (
            <li key={r.id}><a href={r.html_url}>{r.name}</a><span className="muted">{r.description || 'No description'} · updated {new Date(r.pushed_at).toLocaleDateString('en-GB')}</span></li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const p = projects.find((x) => x.id === id);
  usePageTitle(p ? p.title : 'Not found');
  if (!p) return <NotFound />;
  return (
    <article className="panel">
      <p className="week">{p.week}</p>
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>
      <div className="tags">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      <div className="cta">
        <a className="btn" href={p.live}>Open live site</a>
        <a className="btn ghost" href={p.repo}>Source code</a>
        <button className="btn ghost" onClick={() => navigate(-1)}>Back</button>
      </div>
    </article>
  );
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
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  }
  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10) errs.message = 'Please write at least 10 characters.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSent(form.name.trim());
    setForm(EMPTY);
  }
  const a11y = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? k + '-err' : undefined });

  return (
    <>
      <h1>Contact</h1>
      <p className="lead">Questions about a project? Send me a note. (Demo form: messages stay in your browser.)</p>
      <form className="panel form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} autoComplete="name" {...a11y('name')} />
        {errors.name && <p className="err" id="name-err">{errors.name}</p>}

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" {...a11y('email')} />
        {errors.email && <p className="err" id="email-err">{errors.email}</p>}

        <label htmlFor="topic">Topic</label>
        <select id="topic" name="topic" value={form.topic} onChange={handleChange}>
          <option value="project">A project</option>
          <option value="study">Studying together</option>
          <option value="other">Something else</option>
        </select>

        <label htmlFor="message">Message <span className="muted">({form.message.length}/{MAX})</span></label>
        <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} {...a11y('message')} />
        {errors.message && <p className="err" id="message-err">{errors.message}</p>}

        <button className="btn" type="submit">Send</button>
      </form>
      {sent && <p className="panel thanks" role="status">Thanks, {sent}! Your message was received.</p>}
    </>
  );
}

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

function Layout({ children, theme, onToggle }) {
  const cls = ({ isActive }) => (isActive ? 'active' : undefined);
  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <header className="top">
        <Link to="/" className="brand">Ankhaa</Link>
        <nav aria-label="Main">
          <NavLink to="/" end className={cls}>Home</NavLink>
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

function App() {
  const [theme, toggle] = useTheme();
  return (
    <HashRouter>
      <Layout theme={theme} onToggle={toggle}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
