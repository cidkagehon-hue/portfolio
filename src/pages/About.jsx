// pages/About.jsx: photo, bio, education, skills, plus the profile editor (Week 13 Mon)
// and the learning list (Week 12 Mon: array state without mutation)

const BIO_MAX = 200;

function validateProfile(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Name must be at least 2 characters.';
  if (!/^\d{9}$/.test(v.studentId)) e.studentId = 'Gachon student IDs are 9 digits.';
  if (!v.major) e.major = 'Choose a major.';
  if (!v.year) e.year = 'Choose a year.';
  if (!v.bio.trim()) e.bio = 'Write a short bio.';
  else if (v.bio.length > BIO_MAX) e.bio = 'Bio must be under ' + BIO_MAX + ' characters.';
  return e;
}

function ProfileEditor({ profile, onSave, onCancel }) {
  const [form, setForm] = useState(profile);
  const [errors, setErrors] = useState({});
  const [skillInput, setSkillInput] = useState('');
  const fileRef = useRef(null); // file inputs cannot be controlled, so read them with a ref

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === 'studentId' ? value.replace(/\D/g, '').slice(0, 9) : value }));
  }
  function handlePhoto() {
    const file = fileRef.current.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { setErrors((x) => ({ ...x, photo: 'Choose an image file.' })); return; }
    if (file.size > 1.5 * 1024 * 1024) { setErrors((x) => ({ ...x, photo: 'Choose an image under 1.5 MB.' })); return; }
    const reader = new FileReader();
    reader.onload = () => { setForm((f) => ({ ...f, photo: reader.result })); setErrors((x) => ({ ...x, photo: undefined })); };
    reader.readAsDataURL(file);
  }
  function addSkill(e) {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const s = skillInput.trim();
    if (s && !form.skills.includes(s)) setForm((f) => ({ ...f, skills: [...f.skills, s] }));
    setSkillInput('');
  }
  const removeSkill = (s) => setForm((f) => ({ ...f, skills: f.skills.filter((x) => x !== s) }));

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validateProfile(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSave({ ...form, name: form.name.trim(), bio: form.bio.trim() });
  }
  const a11y = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? 'p-' + k + '-err' : undefined });
  const err = (k) => errors[k] && <p className="err" id={'p-' + k + '-err'}>{errors[k]}</p>;

  return (
    <form className="panel form" onSubmit={handleSubmit} noValidate aria-labelledby="edit-title">
      <h2 id="edit-title">Edit my profile</h2>
      <label htmlFor="p-name">Name</label>
      <input id="p-name" name="name" value={form.name} onChange={handleChange} {...a11y('name')} />
      {err('name')}

      <label htmlFor="p-id">Student ID</label>
      <input id="p-id" name="studentId" inputMode="numeric" value={form.studentId} onChange={handleChange} {...a11y('studentId')} />
      {err('studentId')}

      <label htmlFor="p-major">Major</label>
      <select id="p-major" name="major" value={form.major} onChange={handleChange} {...a11y('major')}>
        <option value="">Choose…</option>
        {MAJORS.map((m) => <option key={m}>{m}</option>)}
      </select>
      {err('major')}

      <fieldset className="radios">
        <legend>Year</legend>
        {['1', '2', '3', '4'].map((y) => (
          <label key={y}><input type="radio" name="year" value={y} checked={form.year === y} onChange={handleChange} /> {y}</label>
        ))}
      </fieldset>
      {err('year')}

      <label htmlFor="p-bio">Bio <span className={form.bio.length > BIO_MAX ? 'err' : 'muted'}>({form.bio.length} / {BIO_MAX})</span></label>
      <textarea id="p-bio" name="bio" rows="4" value={form.bio} onChange={handleChange} {...a11y('bio')} />
      {err('bio')}

      <label htmlFor="p-photo">Photo</label>
      <input id="p-photo" type="file" accept="image/*" ref={fileRef} onChange={handlePhoto} />
      {err('photo')}

      <label htmlFor="p-skill">Skills <span className="muted">(press Enter to add)</span></label>
      <input id="p-skill" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={addSkill} placeholder="e.g. Python" />
      <div className="tags">{form.skills.map((s) => <Tag key={s} onRemove={() => removeSkill(s)}>{s}</Tag>)}</div>

      <div className="cta">
        <button className="btn" type="submit">Save profile</button>
        <button className="btn ghost" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

function LearningList() {
  const [items, setItems] = useStoredState('learning', [
    { id: 1, text: 'TypeScript basics', done: false },
    { id: 2, text: 'OWASP Top 10', done: false }
  ]);
  const [text, setText] = useState('');
  function add(e) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setItems((list) => [...list, { id: Date.now(), text: t, done: false }]);
    setText('');
  }
  const toggle = (id) => setItems((list) => list.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  const remove = (id) => setItems((list) => list.filter((i) => i.id !== id));
  const left = items.filter((i) => !i.done).length;

  return (
    <section className="panel" aria-labelledby="ll-title">
      <h2 id="ll-title">What I want to learn next</h2>
      <p className="muted">{left} of {items.length} still to learn</p>
      <ul className="todo">
        {items.map((i) => (
          <li key={i.id}>
            <label><input type="checkbox" checked={i.done} onChange={() => toggle(i.id)} /> <span className={i.done ? 'done' : ''}>{i.text}</span></label>
            <button type="button" className="tag-x" onClick={() => remove(i.id)} aria-label={'Remove ' + i.text}>×</button>
          </li>
        ))}
      </ul>
      <form className="inline-form" onSubmit={add}>
        <label htmlFor="ll-new" className="sr-only">New topic</label>
        <input id="ll-new" value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a topic" />
        <button className="btn" type="submit">Add</button>
      </form>
    </section>
  );
}

// Week 14 Monday homework: my GitHub profile (avatar, bio, followers) loaded with useFetch
function GitHubProfile() {
  const { data: u, loading, error } = useFetch(GH_API + '/users/' + GH_USER);
  return (
    <section className="panel profile" aria-labelledby="gh-profile">
      {loading && <p className="muted">Loading my GitHub profile…</p>}
      {error && <p className="err">{error}</p>}
      {u && (
        <>
          <img className="avatar" src={u.avatar_url} alt={'GitHub avatar of ' + u.login} width="96" height="96" />
          <div>
            <h2 id="gh-profile">On GitHub: <a href={u.html_url}>@{u.login}</a></h2>
            <p>{u.bio || 'No GitHub bio yet.'}</p>
            <p className="muted">{u.followers} followers · {u.following} following · {u.public_repos} public repositories · joined {new Date(u.created_at).getFullYear()}</p>
          </div>
        </>
      )}
    </section>
  );
}

function About() {
  usePageTitle('About');
  const [profile, setProfile] = useStoredState('profile', PROFILE);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <>
      <h1>About me</h1>
      <section className="panel profile">
        <Initials name={profile.name} photo={profile.photo} size={96} />
        <div>
          <h2>{profile.name}</h2>
          <p className="muted">ID {profile.studentId} · Year {profile.year} · {profile.major}</p>
          <p>{profile.bio}</p>
          <div className="tags">{profile.skills.map((s) => <Tag key={s}>{s}</Tag>)}</div>
          {!editing && <button className="btn ghost" onClick={() => { setEditing(true); setSaved(false); }}>Edit profile</button>}
          {saved && <p className="ok" role="status">Profile saved.</p>}
        </div>
      </section>
      {editing && (
        <ProfileEditor profile={profile} onCancel={() => setEditing(false)}
          onSave={(p) => { setProfile(p); setEditing(false); setSaved(true); }} />
      )}
      <GitHubProfile />
      <section className="panel story" aria-labelledby="story-title">
        <h2 id="story-title">My story</h2>
        {STORY.map((para, i) => <p key={i}>{para}</p>)}
      </section>
      <section className="panel">
        <h2>Education</h2>
        <ul className="learned">
          {EDUCATION.map((e) => <li key={e.what}><strong>{e.when}</strong> {e.what} · {e.detail}</li>)}
        </ul>
      </section>
      <section className="panel">
        <h2>Skills</h2>
        <ul className="skills">{SKILLS.map((s) => <SkillBar key={s.name} {...s} />)}</ul>
      </section>
      <LearningList />
    </>
  );
}
