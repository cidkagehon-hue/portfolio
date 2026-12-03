// Compiled from src/data.js (do not edit; edit the source)
const HUB = "https://cidkagehon-hue.github.io/homework-site/";
const GH = "https://github.com/cidkagehon-hue";
const PROFILE = {
  name: "Ankhaa",
  studentId: "202637470",
  major: "Computer Science",
  year: "1",
  bio: "I'm learning to build for the web, with a special interest in cybersecurity and how sites work under the hood.",
  skills: ["HTML", "CSS", "JavaScript", "React", "Git"],
  photo: ""
};
const MAJORS = ["Computer Science", "Cyber Security", "Software Engineering", "AI", "Computer Engineering"];
const EDUCATION = [
  { when: "2026 \u2013", what: "Gachon University", detail: "Web Programming (K0126002) with Dr. Toshpulatov" }
];
const FACTS = [
  { icon: "\u{1F1F2}\u{1F1F3}", label: "From", value: "Mongolia" },
  { icon: "\u{1F393}", label: "Studying at", value: "Gachon University, Korea" },
  { icon: "\u{1F510}", label: "Most curious about", value: "Cybersecurity" },
  { icon: "\u{1F5E3}\uFE0F", label: "Languages", value: "Mongolian \xB7 English \xB7 Korean (learning)" }
];
const HERO_LEAD = "I'm a student from Mongolia at Gachon University in Korea. I'm learning to build for the web, and I'm most curious about cybersecurity: how sites work under the hood and how to keep them safe.";
const STORY = [
  "I'm Ankhaa, from Mongolia. I came to Korea to study at Gachon University, so right now I'm learning two kinds of language at once: Korean for everyday life, and the languages of the web for my future.",
  "I like knowing how things work under the hood. That is what pulled me toward cybersecurity: before you can protect a website, you have to understand how it is built. Web Programming (K0126002) was my first big step, from plain HTML pages in Week 2 to React apps with routing by Week 13.",
  "My biggest project so far is FINORA, a personal finance manager I built with my teammate Anar. Next I want to learn TypeScript and the OWASP Top 10, so the things I build are both useful and safe."
];
const PROJECTS = [
  {
    id: "finora",
    title: "FINORA \xB7 Personal Finance Manager",
    tech: ["HTML", "CSS", "JavaScript"],
    week: "Team project",
    team: "with Anar",
    featured: true,
    summary: "Our team project: track income and expenses, set monthly budgets, see charts and save toward goals, all in Korean won.",
    details: "A dashboard with balance, income, expenses and savings, a 6-month cash-flow chart and a spending-by-category doughnut (Chart.js). Transactions can be added, searched and filtered; budgets and savings goals are saved in localStorage. It also has a project website with the idea, features, tech stack and roadmap.",
    live: HUB + "FINORA/app/index.html",
    site: HUB + "FINORA/",
    repo: GH + "/homework-site/tree/main/FINORA"
  },
  {
    id: "homework-hub",
    title: "Homework Hub",
    tech: ["HTML", "CSS", "JavaScript"],
    week: "Weeks 2\u201313",
    summary: "The site that collects every Web Programming assignment, generated from my folders by a small shell script.",
    details: "Each week has its own folder. A build script reads the folders and writes the home page, so adding homework is just adding a file. Pages open in a preview dialog with keyboard focus handled.",
    live: HUB,
    repo: GH + "/homework-site"
  },
  {
    id: "book-search",
    title: "Book Search App",
    tech: ["JavaScript", "API"],
    week: "Week 7 & 10",
    summary: "Searches the Open Library API and shows covers, authors and years, with loading and error states.",
    details: "Uses fetch with async/await and try/catch. Deployed as its own repository on GitHub Pages in Week 10.",
    live: "https://cidkagehon-hue.github.io/webpro-book-search/",
    repo: GH + "/webpro-book-search"
  },
  {
    id: "weather",
    title: "Weather Dashboard",
    tech: ["React", "API"],
    week: "Week 12",
    summary: "Open-Meteo weather by city name or by latitude and longitude, loaded with useEffect.",
    details: "Search a city (geocoding endpoint), type coordinates, or use your location. Requests are aborted when the place changes, and network, bad-coordinate and rate-limit errors get their own messages.",
    live: HUB + "week12-2/task-1.html",
    repo: GH + "/homework-site/tree/main/week12-2"
  },
  {
    id: "shopping-cart",
    title: "Shopping Cart",
    tech: ["React"],
    week: "Week 12",
    summary: "A cart that never mutates state: add, remove and change quantities with new arrays every time.",
    details: "Six products, a cart sidebar and a total computed from state, plus quantity buttons for each item.",
    live: HUB + "week12-1/task-1.html",
    repo: GH + "/homework-site/tree/main/week12-1"
  },
  {
    id: "profile-editor",
    title: "Student Profile Editor",
    tech: ["React"],
    week: "Week 13",
    summary: "A full controlled form with validation, a live bio counter, photo preview and skill tags.",
    details: "Every field is controlled by state except the photo, which uses useRef because file inputs cannot be controlled.",
    live: HUB + "week13-1/task-1.html",
    repo: GH + "/homework-site/tree/main/week13-1"
  },
  {
    id: "student-card",
    title: "Student Profile Card",
    tech: ["React"],
    week: "Week 11",
    summary: "Task 11-A: a StudentProfileCard component with five props, built as its own Vite project.",
    details: "Built with Vite, then the production build was published from the docs folder on GitHub Pages.",
    live: "https://cidkagehon-hue.github.io/task11/",
    repo: GH + "/task11"
  },
  {
    id: "a11y-audit",
    title: "Accessibility & Performance Audits",
    tech: ["HTML", "CSS"],
    week: "Week 9",
    summary: "Lighthouse audits of my own pages: accessibility 96 \u2192 100 and performance 69 \u2192 100.",
    details: "Real PageSpeed Insights captures before and after: a main landmark and skip link, then compiling JSX ahead of time and deferring scripts.",
    live: HUB + "week9-1/task-1.html",
    repo: GH + "/homework-site/tree/main/week9-1"
  }
];
const SKILLS = [
  { name: "HTML", level: 4 },
  { name: "CSS", level: 4 },
  { name: "JavaScript", level: 3 },
  { name: "React", level: 3 },
  { name: "Git & GitHub", level: 3 },
  { name: "Web security basics", level: 2 }
];
const COURSE_WEEKS = 13;
const WEEK_MAP = [
  { week: "Week 10", what: "Git, GitHub and GitHub Pages: this site is its own repository." },
  { week: "Week 11", what: "Components and props: ProjectCard, SkillBar, Tag, StatCard." },
  { week: "Week 12 Mon", what: "useState with arrays and objects: likes, filters, theme and my learning list (add, tick, remove without mutating)." },
  { week: "Week 12 Fri", what: "useEffect: weather widget (city or latitude/longitude, abortable fetch), GitHub repos, page titles, saving to localStorage." },
  { week: "Week 13 Mon", what: "Controlled forms: the profile editor on About (validation, bio counter, photo with useRef, skill tags) and the contact form." },
  { week: "Week 13 Fri", what: "React Router: Home, About, Projects, Contact, /projects/:id with useParams, NavLink, useNavigate and a 404." }
];
