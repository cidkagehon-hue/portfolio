// Compiled from src/pages/Home.jsx (do not edit; edit the source)
const WEATHER_CODES = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Rime fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  66: "Freezing rain",
  67: "Freezing rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Rain showers",
  81: "Rain showers",
  82: "Violent showers",
  85: "Snow showers",
  86: "Snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with hail",
  99: "Thunderstorm with hail"
};
function WeatherWidget() {
  const [place, setPlace] = useState({ name: "Seongnam (Gachon University)", lat: 37.4505, lon: 127.129 });
  const [mode, setMode] = useState("city");
  const [city, setCity] = useState("");
  const [coords, setCoords] = useState({ lat: "", lon: "" });
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  useEffect(() => {
    const ctrl = new AbortController();
    async function load() {
      setStatus("loading");
      setError("");
      try {
        const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + place.lat + "&longitude=" + place.lon + "&current=temperature_2m,wind_speed_10m,weather_code", { signal: ctrl.signal });
        if (res.status === 429) throw new Error("Too many requests right now. Wait a minute and try again.");
        if (res.status === 400) throw new Error("Open-Meteo could not use those coordinates.");
        if (!res.ok) throw new Error("Weather service error (HTTP " + res.status + ").");
        const data = await res.json();
        setWeather(data.current);
        setStatus("ready");
      } catch (e) {
        if (e.name === "AbortError") return;
        setError(e instanceof TypeError ? "Network problem. Check your connection." : e.message);
        setStatus("error");
      }
    }
    load();
    return () => ctrl.abort();
  }, [place.lat, place.lon]);
  async function searchCity(e) {
    e.preventDefault();
    const q = city.trim();
    if (!q) {
      setError("Type a city name.");
      setStatus("error");
      return;
    }
    try {
      const res = await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&name=" + encodeURIComponent(q));
      const data = await res.json();
      const r = data.results && data.results[0];
      if (!r) {
        setError('No city called "' + q + '" was found.');
        setStatus("error");
        return;
      }
      setPlace({ name: r.name + ", " + r.country, lat: r.latitude, lon: r.longitude });
    } catch (err) {
      setError("Network problem. Check your connection.");
      setStatus("error");
    }
  }
  function handleCoords(e) {
    e.preventDefault();
    const lat = Number(coords.lat), lon = Number(coords.lon);
    if (coords.lat === "" || coords.lon === "" || isNaN(lat) || isNaN(lon)) {
      setError("Enter both latitude and longitude as numbers.");
      setStatus("error");
      return;
    }
    if (lat < -90 || lat > 90) {
      setError("Latitude must be between -90 and 90.");
      setStatus("error");
      return;
    }
    if (lon < -180 || lon > 180) {
      setError("Longitude must be between -180 and 180.");
      setStatus("error");
      return;
    }
    setPlace({ name: lat.toFixed(4) + ", " + lon.toFixed(4), lat, lon });
  }
  function handleMyLocation() {
    if (!navigator.geolocation) {
      setError("Your browser cannot share its location.");
      setStatus("error");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setPlace({ name: "Your location", lat: +pos.coords.latitude.toFixed(4), lon: +pos.coords.longitude.toFixed(4) }),
      () => {
        setError("Location permission was denied.");
        setStatus("error");
      }
    );
  }
  return /* @__PURE__ */ React.createElement("section", { className: "panel weather", "aria-labelledby": "w-title" }, /* @__PURE__ */ React.createElement("h2", { id: "w-title" }, "Weather ", /* @__PURE__ */ React.createElement(WeekBadge, null, "Week 12 Fri \xB7 useEffect")), /* @__PURE__ */ React.createElement("div", { className: "filters", role: "group", "aria-label": "Search by" }, /* @__PURE__ */ React.createElement("button", { type: "button", "aria-pressed": mode === "city", onClick: () => setMode("city") }, "City name"), /* @__PURE__ */ React.createElement("button", { type: "button", "aria-pressed": mode === "coords", onClick: () => setMode("coords") }, "Latitude + longitude"), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: handleMyLocation }, "\u{1F4CD} My location")), mode === "city" ? /* @__PURE__ */ React.createElement("form", { className: "inline-form", onSubmit: searchCity }, /* @__PURE__ */ React.createElement("label", { htmlFor: "w-city", className: "sr-only" }, "City"), /* @__PURE__ */ React.createElement("input", { id: "w-city", value: city, onChange: (e) => setCity(e.target.value), placeholder: "e.g. Ulaanbaatar" }), /* @__PURE__ */ React.createElement("button", { className: "btn", type: "submit" }, "Search")) : /* @__PURE__ */ React.createElement("form", { className: "inline-form", onSubmit: handleCoords, noValidate: true }, /* @__PURE__ */ React.createElement("label", { htmlFor: "w-lat" }, "Lat"), /* @__PURE__ */ React.createElement("input", { id: "w-lat", type: "number", step: "any", min: "-90", max: "90", value: coords.lat, onChange: (e) => setCoords({ ...coords, lat: e.target.value }), placeholder: "37.45" }), /* @__PURE__ */ React.createElement("label", { htmlFor: "w-lon" }, "Lon"), /* @__PURE__ */ React.createElement("input", { id: "w-lon", type: "number", step: "any", min: "-180", max: "180", value: coords.lon, onChange: (e) => setCoords({ ...coords, lon: e.target.value }), placeholder: "127.13" }), /* @__PURE__ */ React.createElement("button", { className: "btn", type: "submit" }, "Show")), /* @__PURE__ */ React.createElement("div", { className: "weather-now", "aria-live": "polite" }, /* @__PURE__ */ React.createElement("p", { className: "muted" }, place.name, " \xB7 ", place.lat, ", ", place.lon), status === "loading" && /* @__PURE__ */ React.createElement("p", { className: "muted" }, "Loading weather\u2026"), status === "error" && /* @__PURE__ */ React.createElement("p", { className: "err" }, error), status === "ready" && weather && /* @__PURE__ */ React.createElement("p", { className: "temp" }, /* @__PURE__ */ React.createElement("strong", null, weather.temperature_2m, " \xB0C"), " ", WEATHER_CODES[weather.weather_code] || "Unknown", " \xB7 wind ", weather.wind_speed_10m, " km/h")));
}
function Home() {
  usePageTitle("Home");
  const techCount = new Set(PROJECTS.flatMap((p) => p.tech)).size;
  const featured = PROJECTS.find((p) => p.featured);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("section", { className: "hero" }, /* @__PURE__ */ React.createElement("p", { className: "eyebrow" }, PROFILE.major, " student \xB7 Gachon University"), /* @__PURE__ */ React.createElement("h1", null, "Hi, I'm ", PROFILE.name, "."), /* @__PURE__ */ React.createElement("p", { className: "lead" }, HERO_LEAD), /* @__PURE__ */ React.createElement("div", { className: "cta" }, /* @__PURE__ */ React.createElement(Link, { className: "btn", to: "/projects" }, "See my projects"), /* @__PURE__ */ React.createElement(Link, { className: "btn ghost", to: "/about" }, "About me"), /* @__PURE__ */ React.createElement("a", { className: "btn ghost", href: HUB }, "Homework hub"))), /* @__PURE__ */ React.createElement("section", { className: "facts", "aria-label": "Quick facts about me" }, FACTS.map((f) => /* @__PURE__ */ React.createElement(FactCard, { key: f.label, ...f }))), featured && /* @__PURE__ */ React.createElement("section", { className: "panel featured", "aria-labelledby": "feat-title" }, /* @__PURE__ */ React.createElement("p", { className: "week" }, "Featured \xB7 ", featured.week, featured.team && /* @__PURE__ */ React.createElement("span", { className: "team-badge" }, featured.team)), /* @__PURE__ */ React.createElement("h2", { id: "feat-title" }, featured.title), /* @__PURE__ */ React.createElement("p", null, featured.summary), /* @__PURE__ */ React.createElement("div", { className: "tags" }, featured.tech.map((t) => /* @__PURE__ */ React.createElement(Tag, { key: t }, t))), /* @__PURE__ */ React.createElement("div", { className: "cta" }, /* @__PURE__ */ React.createElement("a", { className: "btn", href: featured.live }, "Try the live app"), featured.site && /* @__PURE__ */ React.createElement("a", { className: "btn ghost", href: featured.site }, "Project website"), /* @__PURE__ */ React.createElement(Link, { className: "btn ghost", to: "/projects/" + featured.id }, "Details"))), /* @__PURE__ */ React.createElement("section", { className: "stats", "aria-label": "At a glance" }, /* @__PURE__ */ React.createElement(StatCard, { value: PROJECTS.length, label: "projects" }), /* @__PURE__ */ React.createElement(StatCard, { value: techCount, label: "technologies" }), /* @__PURE__ */ React.createElement(StatCard, { value: COURSE_WEEKS, label: "weeks of web programming" })), /* @__PURE__ */ React.createElement(WeatherWidget, null), /* @__PURE__ */ React.createElement("section", { className: "panel" }, /* @__PURE__ */ React.createElement("h2", null, "Course weeks on this page"), /* @__PURE__ */ React.createElement("ul", { className: "learned" }, WEEK_MAP.map((w) => /* @__PURE__ */ React.createElement("li", { key: w.week }, /* @__PURE__ */ React.createElement("strong", null, w.week), " \xB7 ", w.what)))));
}
