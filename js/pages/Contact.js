// Compiled from src/pages/Contact.jsx (do not edit; edit the source)
const EMPTY_MESSAGE = { name: "", email: "", topic: "project", message: "", copy: false };
const MESSAGE_MAX = 300;
function Contact() {
  usePageTitle("Contact");
  const [form, setForm] = useState(EMPTY_MESSAGE);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState("");
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : name === "message" ? value.slice(0, MESSAGE_MAX) : value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: void 0 }));
  }
  function validate(f) {
    const errs = {};
    if (!f.name.trim()) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errs.email = "Please enter a valid email address.";
    if (f.message.trim().length < 10) errs.message = "Please write at least 10 characters.";
    return errs;
  }
  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    console.log("Contact form submitted:", form);
    setSent(form.name.trim());
    setForm(EMPTY_MESSAGE);
  }
  const a11y = (k) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? k + "-err" : void 0 });
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h1", null, "Contact"), /* @__PURE__ */ React.createElement("p", { className: "lead" }, "Questions about a project? Send me a note. (Demo form: the message is logged to the browser console, nothing is sent.)"), /* @__PURE__ */ React.createElement("form", { className: "panel form", onSubmit: handleSubmit, noValidate: true }, /* @__PURE__ */ React.createElement("h2", null, "Message"), /* @__PURE__ */ React.createElement("label", { htmlFor: "name" }, "Name"), /* @__PURE__ */ React.createElement("input", { id: "name", name: "name", value: form.name, onChange: handleChange, autoComplete: "name", ...a11y("name") }), errors.name && /* @__PURE__ */ React.createElement("p", { className: "err", id: "name-err" }, errors.name), /* @__PURE__ */ React.createElement("label", { htmlFor: "email" }, "Email"), /* @__PURE__ */ React.createElement("input", { id: "email", name: "email", type: "email", value: form.email, onChange: handleChange, autoComplete: "email", ...a11y("email") }), errors.email && /* @__PURE__ */ React.createElement("p", { className: "err", id: "email-err" }, errors.email), /* @__PURE__ */ React.createElement("label", { htmlFor: "topic" }, "Topic"), /* @__PURE__ */ React.createElement("select", { id: "topic", name: "topic", value: form.topic, onChange: handleChange }, /* @__PURE__ */ React.createElement("option", { value: "project" }, "A project"), /* @__PURE__ */ React.createElement("option", { value: "study" }, "Studying together"), /* @__PURE__ */ React.createElement("option", { value: "other" }, "Something else")), /* @__PURE__ */ React.createElement("label", { htmlFor: "message" }, "Message ", /* @__PURE__ */ React.createElement("span", { className: "muted" }, "(", form.message.length, "/", MESSAGE_MAX, ")")), /* @__PURE__ */ React.createElement("textarea", { id: "message", name: "message", rows: "5", value: form.message, onChange: handleChange, ...a11y("message") }), errors.message && /* @__PURE__ */ React.createElement("p", { className: "err", id: "message-err" }, errors.message), /* @__PURE__ */ React.createElement("label", { className: "check" }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", name: "copy", checked: form.copy, onChange: handleChange }), " Send me a copy"), /* @__PURE__ */ React.createElement("button", { className: "btn", type: "submit" }, "Send")), sent && /* @__PURE__ */ React.createElement("p", { className: "panel thanks", role: "status" }, "Thanks, ", sent, "! Your message was received."));
}
