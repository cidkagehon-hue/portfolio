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
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : initial; } catch (e) { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }, [key, value]);
  return [value, setValue];
}

function useTheme() {
  const [theme, setTheme] = useStoredState('theme-v2', document.documentElement.dataset.theme || 'light');
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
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

function Tag({ children, onRemove }) {
  return (
    <span className="tag">{children}
      {onRemove && <button type="button" className="tag-x" onClick={onRemove} aria-label={'Remove ' + children}>×</button>}
    </span>
  );
}

function StatCard({ value, label }) {
  return <div className="stat"><strong>{value}</strong><span>{label}</span></div>;
}

function WeekBadge({ children }) { return <span className="week-badge">{children}</span>; }

function ProjectCard({ id, title, tech, week, team, summary, liked, onLike }) {
  return (
    <article className="project">
      <p className="week">{week}{team && <span className="team-badge">{team}</span>}</p>
      <h3><Link to={'/projects/' + id}>{title}</Link></h3>
      <p>{summary}</p>
      <div className="tags">{tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      <button className={liked ? 'like on' : 'like'} aria-pressed={liked} onClick={onLike}>
        {liked ? '♥ Liked' : '♡ Like'}
      </button>
    </article>
  );
}

function Initials({ name, photo, size }) {
  const letters = name.trim().split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase() || '?';
  return photo
    ? <img className="avatar" src={photo} alt={name + "'s photo"} width={size} height={size} />
    : <span className="avatar" style={{ width: size, height: size }} aria-hidden="true">{letters}</span>;
}

function FactCard({ icon, label, value }) {
  return (
    <div className="fact">
      <span className="fact-icon" aria-hidden="true">{icon}</span>
      <span><small>{label}</small><strong>{value}</strong></span>
    </div>
  );
}
