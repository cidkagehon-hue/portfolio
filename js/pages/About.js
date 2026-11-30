// Compiled from src/pages/About.jsx (do not edit; edit the source)
// pages/About.jsx: photo, bio, education, skills, plus the profile editor (Week 13 Mon)
// and the learning list (Week 12 Mon: array state without mutation)
const BIO_MAX = 200;
function validateProfile(v) {
    const e = {};
    if (v.name.trim().length < 2)
        e.name = 'Name must be at least 2 characters.';
    if (!/^\d{9}$/.test(v.studentId))
        e.studentId = 'Gachon student IDs are 9 digits.';
    if (!v.major)
        e.major = 'Choose a major.';
    if (!v.year)
        e.year = 'Choose a year.';
    if (!v.bio.trim())
        e.bio = 'Write a short bio.';
    else if (v.bio.length > BIO_MAX)
        e.bio = 'Bio must be under ' + BIO_MAX + ' characters.';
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
        if (!file)
            return;
        if (!file.type.startsWith('image/')) {
            setErrors((x) => ({ ...x, photo: 'Choose an image file.' }));
            return;
        }
        if (file.size > 1.5 * 1024 * 1024) {
            setErrors((x) => ({ ...x, photo: 'Choose an image under 1.5 MB.' }));
            return;
        }
        const reader = new FileReader();
        reader.onload = () => { setForm((f) => ({ ...f, photo: reader.result })); setErrors((x) => ({ ...x, photo: undefined })); };
        reader.readAsDataURL(file);
    }
    function addSkill(e) {
        if (e.key !== 'Enter')
            return;
        e.preventDefault();
        const s = skillInput.trim();
        if (s && !form.skills.includes(s))
            setForm((f) => ({ ...f, skills: [...f.skills, s] }));
        setSkillInput('');
    }
    const removeSkill = (s) => setForm((f) => ({ ...f, skills: f.skills.filter((x) => x !== s) }));
    function handleSubmit(e) {
        e.preventDefault();
        const errs = validateProfile(form);
        setErrors(errs);
        if (Object.keys(errs).length)
            return;
        onSave({ ...form, name: form.name.trim(), bio: form.bio.trim() });
    }
    const a11y = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? 'p-' + k + '-err' : undefined });
    const err = (k) => errors[k] && React.createElement("p", { className: "err", id: 'p-' + k + '-err' }, errors[k]);
    return (React.createElement("form", { className: "panel form", onSubmit: handleSubmit, noValidate: true, "aria-labelledby": "edit-title" },
        React.createElement("h2", { id: "edit-title" },
            "Edit my profile ",
            React.createElement(WeekBadge, null, "Week 13 Mon \u00B7 forms")),
        React.createElement("label", { htmlFor: "p-name" }, "Name"),
        React.createElement("input", { id: "p-name", name: "name", value: form.name, onChange: handleChange, ...a11y('name') }),
        err('name'),
        React.createElement("label", { htmlFor: "p-id" }, "Student ID"),
        React.createElement("input", { id: "p-id", name: "studentId", inputMode: "numeric", value: form.studentId, onChange: handleChange, ...a11y('studentId') }),
        err('studentId'),
        React.createElement("label", { htmlFor: "p-major" }, "Major"),
        React.createElement("select", { id: "p-major", name: "major", value: form.major, onChange: handleChange, ...a11y('major') },
            React.createElement("option", { value: "" }, "Choose\u2026"),
            MAJORS.map((m) => React.createElement("option", { key: m }, m))),
        err('major'),
        React.createElement("fieldset", { className: "radios" },
            React.createElement("legend", null, "Year"),
            ['1', '2', '3', '4'].map((y) => (React.createElement("label", { key: y },
                React.createElement("input", { type: "radio", name: "year", value: y, checked: form.year === y, onChange: handleChange }),
                " ",
                y)))),
        err('year'),
        React.createElement("label", { htmlFor: "p-bio" },
            "Bio ",
            React.createElement("span", { className: form.bio.length > BIO_MAX ? 'err' : 'muted' },
                "(",
                form.bio.length,
                " / ",
                BIO_MAX,
                ")")),
        React.createElement("textarea", { id: "p-bio", name: "bio", rows: "4", value: form.bio, onChange: handleChange, ...a11y('bio') }),
        err('bio'),
        React.createElement("label", { htmlFor: "p-photo" }, "Photo"),
        React.createElement("input", { id: "p-photo", type: "file", accept: "image/*", ref: fileRef, onChange: handlePhoto }),
        err('photo'),
        React.createElement("label", { htmlFor: "p-skill" },
            "Skills ",
            React.createElement("span", { className: "muted" }, "(press Enter to add)")),
        React.createElement("input", { id: "p-skill", value: skillInput, onChange: (e) => setSkillInput(e.target.value), onKeyDown: addSkill, placeholder: "e.g. Python" }),
        React.createElement("div", { className: "tags" }, form.skills.map((s) => React.createElement(Tag, { key: s, onRemove: () => removeSkill(s) }, s))),
        React.createElement("div", { className: "cta" },
            React.createElement("button", { className: "btn", type: "submit" }, "Save profile"),
            React.createElement("button", { className: "btn ghost", type: "button", onClick: onCancel }, "Cancel"))));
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
        if (!t)
            return;
        setItems((list) => [...list, { id: Date.now(), text: t, done: false }]);
        setText('');
    }
    const toggle = (id) => setItems((list) => list.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
    const remove = (id) => setItems((list) => list.filter((i) => i.id !== id));
    const left = items.filter((i) => !i.done).length;
    return (React.createElement("section", { className: "panel", "aria-labelledby": "ll-title" },
        React.createElement("h2", { id: "ll-title" },
            "What I want to learn next ",
            React.createElement(WeekBadge, null, "Week 12 Mon \u00B7 useState")),
        React.createElement("p", { className: "muted" },
            left,
            " of ",
            items.length,
            " still to learn"),
        React.createElement("ul", { className: "todo" }, items.map((i) => (React.createElement("li", { key: i.id },
            React.createElement("label", null,
                React.createElement("input", { type: "checkbox", checked: i.done, onChange: () => toggle(i.id) }),
                " ",
                React.createElement("span", { className: i.done ? 'done' : '' }, i.text)),
            React.createElement("button", { type: "button", className: "tag-x", onClick: () => remove(i.id), "aria-label": 'Remove ' + i.text }, "\u00D7"))))),
        React.createElement("form", { className: "inline-form", onSubmit: add },
            React.createElement("label", { htmlFor: "ll-new", className: "sr-only" }, "New topic"),
            React.createElement("input", { id: "ll-new", value: text, onChange: (e) => setText(e.target.value), placeholder: "Add a topic" }),
            React.createElement("button", { className: "btn", type: "submit" }, "Add"))));
}
function About() {
    usePageTitle('About');
    const [profile, setProfile] = useStoredState('profile', PROFILE);
    const [editing, setEditing] = useState(false);
    const [saved, setSaved] = useState(false);
    return (React.createElement(React.Fragment, null,
        React.createElement("h1", null, "About me"),
        React.createElement("section", { className: "panel profile" },
            React.createElement(Initials, { name: profile.name, photo: profile.photo, size: 96 }),
            React.createElement("div", null,
                React.createElement("h2", null, profile.name),
                React.createElement("p", { className: "muted" },
                    "ID ",
                    profile.studentId,
                    " \u00B7 Year ",
                    profile.year,
                    " \u00B7 ",
                    profile.major),
                React.createElement("p", null, profile.bio),
                React.createElement("div", { className: "tags" }, profile.skills.map((s) => React.createElement(Tag, { key: s }, s))),
                !editing && React.createElement("button", { className: "btn ghost", onClick: () => { setEditing(true); setSaved(false); } }, "Edit profile"),
                saved && React.createElement("p", { className: "ok", role: "status" }, "Profile saved."))),
        editing && (React.createElement(ProfileEditor, { profile: profile, onCancel: () => setEditing(false), onSave: (p) => { setProfile(p); setEditing(false); setSaved(true); } })),
        React.createElement("section", { className: "panel" },
            React.createElement("h2", null, "Education"),
            React.createElement("ul", { className: "learned" }, EDUCATION.map((e) => React.createElement("li", { key: e.what },
                React.createElement("strong", null, e.when),
                " ",
                e.what,
                " \u00B7 ",
                e.detail)))),
        React.createElement("section", { className: "panel" },
            React.createElement("h2", null, "Skills"),
            React.createElement("ul", { className: "skills" }, SKILLS.map((s) => React.createElement(SkillBar, { key: s.name, ...s })))),
        React.createElement(LearningList, null)));
}
