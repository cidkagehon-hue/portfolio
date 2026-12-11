// Compiled from src/pages/About.jsx (do not edit; edit the source)
const BIO_MAX = 200;
function validateProfile(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Name must be at least 2 characters.";
  if (!/^\d{9}$/.test(v.studentId)) e.studentId = "Gachon student IDs are 9 digits.";
  if (!v.major) e.major = "Choose a major.";
  if (!v.year) e.year = "Choose a year.";
  if (!v.bio.trim()) e.bio = "Write a short bio.";
  else if (v.bio.length > BIO_MAX) e.bio = "Bio must be under " + BIO_MAX + " characters.";
  return e;
}
function ProfileEditor({ profile, onSave, onCancel }) {
  const [form, setForm] = useState(profile);
  const [errors, setErrors] = useState({});
  const [skillInput, setSkillInput] = useState("");
  const fileRef = useRef(null);
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "studentId" ? value.replace(/\D/g, "").slice(0, 9) : value }));
  }
  function handlePhoto() {
    const file = fileRef.current.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors((x) => ({ ...x, photo: "Choose an image file." }));
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setErrors((x) => ({ ...x, photo: "Choose an image under 1.5 MB." }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((f) => ({ ...f, photo: reader.result }));
      setErrors((x) => ({ ...x, photo: void 0 }));
    };
    reader.readAsDataURL(file);
  }
  function addSkill(e) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const s = skillInput.trim();
    if (s && !form.skills.includes(s)) setForm((f) => ({ ...f, skills: [...f.skills, s] }));
    setSkillInput("");
  }
  const removeSkill = (s) => setForm((f) => ({ ...f, skills: f.skills.filter((x) => x !== s) }));
  function handleSubmit(e) {
    e.preventDefault();
    const errs = validateProfile(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSave({ ...form, name: form.name.trim(), bio: form.bio.trim() });
  }
  const a11y = (k) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? "p-" + k + "-err" : void 0 });
  const err = (k) => errors[k] && /* @__PURE__ */ React.createElement("p", { className: "err", id: "p-" + k + "-err" }, errors[k]);
  return /* @__PURE__ */ React.createElement("form", { className: "panel form", onSubmit: handleSubmit, noValidate: true, "aria-labelledby": "edit-title" }, /* @__PURE__ */ React.createElement("h2", { id: "edit-title" }, "Edit my profile"), /* @__PURE__ */ React.createElement("label", { htmlFor: "p-name" }, "Name"), /* @__PURE__ */ React.createElement("input", { id: "p-name", name: "name", value: form.name, onChange: handleChange, ...a11y("name") }), err("name"), /* @__PURE__ */ React.createElement("label", { htmlFor: "p-id" }, "Student ID"), /* @__PURE__ */ React.createElement("input", { id: "p-id", name: "studentId", inputMode: "numeric", value: form.studentId, onChange: handleChange, ...a11y("studentId") }), err("studentId"), /* @__PURE__ */ React.createElement("label", { htmlFor: "p-major" }, "Major"), /* @__PURE__ */ React.createElement("select", { id: "p-major", name: "major", value: form.major, onChange: handleChange, ...a11y("major") }, /* @__PURE__ */ React.createElement("option", { value: "" }, "Choose\u2026"), MAJORS.map((m) => /* @__PURE__ */ React.createElement("option", { key: m }, m))), err("major"), /* @__PURE__ */ React.createElement("fieldset", { className: "radios" }, /* @__PURE__ */ React.createElement("legend", null, "Year"), ["1", "2", "3", "4"].map((y) => /* @__PURE__ */ React.createElement("label", { key: y }, /* @__PURE__ */ React.createElement("input", { type: "radio", name: "year", value: y, checked: form.year === y, onChange: handleChange }), " ", y))), err("year"), /* @__PURE__ */ React.createElement("label", { htmlFor: "p-bio" }, "Bio ", /* @__PURE__ */ React.createElement("span", { className: form.bio.length > BIO_MAX ? "err" : "muted" }, "(", form.bio.length, " / ", BIO_MAX, ")")), /* @__PURE__ */ React.createElement("textarea", { id: "p-bio", name: "bio", rows: "4", value: form.bio, onChange: handleChange, ...a11y("bio") }), err("bio"), /* @__PURE__ */ React.createElement("label", { htmlFor: "p-photo" }, "Photo"), /* @__PURE__ */ React.createElement("input", { id: "p-photo", type: "file", accept: "image/*", ref: fileRef, onChange: handlePhoto }), err("photo"), /* @__PURE__ */ React.createElement("label", { htmlFor: "p-skill" }, "Skills ", /* @__PURE__ */ React.createElement("span", { className: "muted" }, "(press Enter to add)")), /* @__PURE__ */ React.createElement("input", { id: "p-skill", value: skillInput, onChange: (e) => setSkillInput(e.target.value), onKeyDown: addSkill, placeholder: "e.g. Python" }), /* @__PURE__ */ React.createElement("div", { className: "tags" }, form.skills.map((s) => /* @__PURE__ */ React.createElement(Tag, { key: s, onRemove: () => removeSkill(s) }, s))), /* @__PURE__ */ React.createElement("div", { className: "cta" }, /* @__PURE__ */ React.createElement("button", { className: "btn", type: "submit" }, "Save profile"), /* @__PURE__ */ React.createElement("button", { className: "btn ghost", type: "button", onClick: onCancel }, "Cancel")));
}
function LearningList() {
  const [items, setItems] = useStoredState("learning", [
    { id: 1, text: "TypeScript basics", done: false },
    { id: 2, text: "OWASP Top 10", done: false }
  ]);
  const [text, setText] = useState("");
  function add(e) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setItems((list) => [...list, { id: Date.now(), text: t, done: false }]);
    setText("");
  }
  const toggle = (id) => setItems((list) => list.map((i) => i.id === id ? { ...i, done: !i.done } : i));
  const remove = (id) => setItems((list) => list.filter((i) => i.id !== id));
  const left = items.filter((i) => !i.done).length;
  return /* @__PURE__ */ React.createElement("section", { className: "panel", "aria-labelledby": "ll-title" }, /* @__PURE__ */ React.createElement("h2", { id: "ll-title" }, "What I want to learn next"), /* @__PURE__ */ React.createElement("p", { className: "muted" }, left, " of ", items.length, " still to learn"), /* @__PURE__ */ React.createElement("ul", { className: "todo" }, items.map((i) => /* @__PURE__ */ React.createElement("li", { key: i.id }, /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: i.done, onChange: () => toggle(i.id) }), " ", /* @__PURE__ */ React.createElement("span", { className: i.done ? "done" : "" }, i.text)), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tag-x", onClick: () => remove(i.id), "aria-label": "Remove " + i.text }, "\xD7")))), /* @__PURE__ */ React.createElement("form", { className: "inline-form", onSubmit: add }, /* @__PURE__ */ React.createElement("label", { htmlFor: "ll-new", className: "sr-only" }, "New topic"), /* @__PURE__ */ React.createElement("input", { id: "ll-new", value: text, onChange: (e) => setText(e.target.value), placeholder: "Add a topic" }), /* @__PURE__ */ React.createElement("button", { className: "btn", type: "submit" }, "Add")));
}
function GitHubProfile() {
  const { data: u, loading, error } = useFetch(GH_API + "/users/" + GH_USER);
  return /* @__PURE__ */ React.createElement("section", { className: "panel profile", "aria-labelledby": "gh-profile" }, loading && /* @__PURE__ */ React.createElement("p", { className: "muted" }, "Loading my GitHub profile\u2026"), error && /* @__PURE__ */ React.createElement("p", { className: "err" }, error), u && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("img", { className: "avatar", src: u.avatar_url, alt: "GitHub avatar of " + u.login, width: "96", height: "96" }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { id: "gh-profile" }, "On GitHub: ", /* @__PURE__ */ React.createElement("a", { href: u.html_url }, "@", u.login)), /* @__PURE__ */ React.createElement("p", null, u.bio || "No GitHub bio yet."), /* @__PURE__ */ React.createElement("p", { className: "muted" }, u.followers, " followers \xB7 ", u.following, " following \xB7 ", u.public_repos, " public repositories \xB7 joined ", new Date(u.created_at).getFullYear()))));
}
function About() {
  usePageTitle("About");
  const [profile, setProfile] = useStoredState("profile", PROFILE);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h1", null, "About me"), /* @__PURE__ */ React.createElement("section", { className: "panel profile" }, /* @__PURE__ */ React.createElement(Initials, { name: profile.name, photo: profile.photo, size: 96 }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", null, profile.name), /* @__PURE__ */ React.createElement("p", { className: "muted" }, "ID ", profile.studentId, " \xB7 Year ", profile.year, " \xB7 ", profile.major), /* @__PURE__ */ React.createElement("p", null, profile.bio), /* @__PURE__ */ React.createElement("div", { className: "tags" }, profile.skills.map((s) => /* @__PURE__ */ React.createElement(Tag, { key: s }, s))), !editing && /* @__PURE__ */ React.createElement("button", { className: "btn ghost", onClick: () => {
    setEditing(true);
    setSaved(false);
  } }, "Edit profile"), saved && /* @__PURE__ */ React.createElement("p", { className: "ok", role: "status" }, "Profile saved."))), editing && /* @__PURE__ */ React.createElement(
    ProfileEditor,
    {
      profile,
      onCancel: () => setEditing(false),
      onSave: (p) => {
        setProfile(p);
        setEditing(false);
        setSaved(true);
      }
    }
  ), /* @__PURE__ */ React.createElement(GitHubProfile, null), /* @__PURE__ */ React.createElement("section", { className: "panel story", "aria-labelledby": "story-title" }, /* @__PURE__ */ React.createElement("h2", { id: "story-title" }, "My story"), STORY.map((para, i) => /* @__PURE__ */ React.createElement("p", { key: i }, para))), /* @__PURE__ */ React.createElement("section", { className: "panel" }, /* @__PURE__ */ React.createElement("h2", null, "Education"), /* @__PURE__ */ React.createElement("ul", { className: "learned" }, EDUCATION.map((e) => /* @__PURE__ */ React.createElement("li", { key: e.what }, /* @__PURE__ */ React.createElement("strong", null, e.when), " ", e.what, " \xB7 ", e.detail)))), /* @__PURE__ */ React.createElement("section", { className: "panel" }, /* @__PURE__ */ React.createElement("h2", null, "Skills"), /* @__PURE__ */ React.createElement("ul", { className: "skills" }, SKILLS.map((s) => /* @__PURE__ */ React.createElement(SkillBar, { key: s.name, ...s })))), /* @__PURE__ */ React.createElement(LearningList, null));
}
