// Compiled from src/pages/Contact.jsx (do not edit; edit the source)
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
        if (errors[name])
            setErrors((x) => ({ ...x, [name]: undefined }));
    }
    function validate(f) {
        const errs = {};
        if (!f.name.trim())
            errs.name = 'Please enter your name.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email))
            errs.email = 'Please enter a valid email address.';
        if (f.message.trim().length < 10)
            errs.message = 'Please write at least 10 characters.';
        return errs;
    }
    function handleSubmit(e) {
        e.preventDefault();
        const errs = validate(form);
        setErrors(errs);
        if (Object.keys(errs).length)
            return;
        console.log('Contact form submitted:', form);
        setSent(form.name.trim());
        setForm(EMPTY_MESSAGE);
    }
    const a11y = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? k + '-err' : undefined });
    return (React.createElement(React.Fragment, null,
        React.createElement("h1", null, "Contact"),
        React.createElement("p", { className: "lead" }, "Questions about a project? Send me a note. (Demo form: the message is logged to the browser console, nothing is sent.)"),
        React.createElement("form", { className: "panel form", onSubmit: handleSubmit, noValidate: true },
            React.createElement("h2", null,
                "Message ",
                React.createElement(WeekBadge, null, "Week 13 Mon \u00B7 controlled form")),
            React.createElement("label", { htmlFor: "name" }, "Name"),
            React.createElement("input", { id: "name", name: "name", value: form.name, onChange: handleChange, autoComplete: "name", ...a11y('name') }),
            errors.name && React.createElement("p", { className: "err", id: "name-err" }, errors.name),
            React.createElement("label", { htmlFor: "email" }, "Email"),
            React.createElement("input", { id: "email", name: "email", type: "email", value: form.email, onChange: handleChange, autoComplete: "email", ...a11y('email') }),
            errors.email && React.createElement("p", { className: "err", id: "email-err" }, errors.email),
            React.createElement("label", { htmlFor: "topic" }, "Topic"),
            React.createElement("select", { id: "topic", name: "topic", value: form.topic, onChange: handleChange },
                React.createElement("option", { value: "project" }, "A project"),
                React.createElement("option", { value: "study" }, "Studying together"),
                React.createElement("option", { value: "other" }, "Something else")),
            React.createElement("label", { htmlFor: "message" },
                "Message ",
                React.createElement("span", { className: "muted" },
                    "(",
                    form.message.length,
                    "/",
                    MESSAGE_MAX,
                    ")")),
            React.createElement("textarea", { id: "message", name: "message", rows: "5", value: form.message, onChange: handleChange, ...a11y('message') }),
            errors.message && React.createElement("p", { className: "err", id: "message-err" }, errors.message),
            React.createElement("label", { className: "check" },
                React.createElement("input", { type: "checkbox", name: "copy", checked: form.copy, onChange: handleChange }),
                " Send me a copy"),
            React.createElement("button", { className: "btn", type: "submit" }, "Send")),
        sent && React.createElement("p", { className: "panel thanks", role: "status" },
            "Thanks, ",
            sent,
            "! Your message was received.")));
}
