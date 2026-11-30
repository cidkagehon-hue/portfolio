// pages/Contact.jsx: React-controlled form (Week 13 Mon), one handler for every field, logs to the console
const EMPTY_MESSAGE = { name: '', email: '', topic: 'project', message: '', copy: false };
const MESSAGE_MAX = 300;

function Contact() {
  usePageTitle('Contact');
  const [form, setForm] = useState(EMPTY_MESSAGE);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState('');

  // one handler for all fields: reads e.target.name
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : name === 'message' ? value.slice(0, MESSAGE_MAX) : value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  }
  function validate(f) {
    const errs = {};
    if (!f.name.trim()) errs.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errs.email = 'Please enter a valid email address.';
    if (f.message.trim().length < 10) errs.message = 'Please write at least 10 characters.';
    return errs;
  }
  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    console.log('Contact form submitted:', form);
    setSent(form.name.trim());
    setForm(EMPTY_MESSAGE);
  }
  const a11y = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? k + '-err' : undefined });

  return (
    <>
      <h1>Contact</h1>
      <p className="lead">Questions about a project? Send me a note. (Demo form: the message is logged to the browser console, nothing is sent.)</p>
      <form className="panel form" onSubmit={handleSubmit} noValidate>
        <h2>Message <WeekBadge>Week 13 Mon · controlled form</WeekBadge></h2>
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

        <label htmlFor="message">Message <span className="muted">({form.message.length}/{MESSAGE_MAX})</span></label>
        <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} {...a11y('message')} />
        {errors.message && <p className="err" id="message-err">{errors.message}</p>}

        <label className="check"><input type="checkbox" name="copy" checked={form.copy} onChange={handleChange} /> Send me a copy</label>

        <button className="btn" type="submit">Send</button>
      </form>
      {sent && <p className="panel thanks" role="status">Thanks, {sent}! Your message was received.</p>}
    </>
  );
}
