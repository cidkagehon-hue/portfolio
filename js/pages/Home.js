// Compiled from src/pages/Home.jsx (do not edit; edit the source)
// pages/Home.jsx: hero, 3 stat callouts, the weather widget and where each week shows up
const WEATHER_CODES = {
    0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast', 45: 'Fog', 48: 'Rime fog',
    51: 'Light drizzle', 53: 'Drizzle', 55: 'Heavy drizzle', 61: 'Light rain', 63: 'Rain', 65: 'Heavy rain',
    66: 'Freezing rain', 67: 'Freezing rain', 71: 'Light snow', 73: 'Snow', 75: 'Heavy snow', 77: 'Snow grains',
    80: 'Rain showers', 81: 'Rain showers', 82: 'Violent showers', 85: 'Snow showers', 86: 'Snow showers',
    95: 'Thunderstorm', 96: 'Thunderstorm with hail', 99: 'Thunderstorm with hail'
};
// Week 12 Friday: useEffect fetch whenever the coordinates change
function WeatherWidget() {
    const [place, setPlace] = useState({ name: 'Seongnam (Gachon University)', lat: 37.4505, lon: 127.1290 });
    const [mode, setMode] = useState('city');
    const [city, setCity] = useState('');
    const [coords, setCoords] = useState({ lat: '', lon: '' });
    const [weather, setWeather] = useState(null);
    const [status, setStatus] = useState('loading');
    const [error, setError] = useState('');
    useEffect(() => {
        const ctrl = new AbortController();
        async function load() {
            setStatus('loading');
            setError('');
            try {
                const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=' + place.lat + '&longitude=' + place.lon +
                    '&current=temperature_2m,wind_speed_10m,weather_code', { signal: ctrl.signal });
                if (res.status === 429)
                    throw new Error('Too many requests right now. Wait a minute and try again.');
                if (res.status === 400)
                    throw new Error('Open-Meteo could not use those coordinates.');
                if (!res.ok)
                    throw new Error('Weather service error (HTTP ' + res.status + ').');
                const data = await res.json();
                setWeather(data.current);
                setStatus('ready');
            }
            catch (e) {
                if (e.name === 'AbortError')
                    return;
                setError(e instanceof TypeError ? 'Network problem. Check your connection.' : e.message);
                setStatus('error');
            }
        }
        load();
        return () => ctrl.abort();
    }, [place.lat, place.lon]);
    async function searchCity(e) {
        e.preventDefault();
        const q = city.trim();
        if (!q) {
            setError('Type a city name.');
            setStatus('error');
            return;
        }
        try {
            const res = await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&name=' + encodeURIComponent(q));
            const data = await res.json();
            const r = data.results && data.results[0];
            if (!r) {
                setError('No city called "' + q + '" was found.');
                setStatus('error');
                return;
            }
            setPlace({ name: r.name + ', ' + r.country, lat: r.latitude, lon: r.longitude });
        }
        catch (err) {
            setError('Network problem. Check your connection.');
            setStatus('error');
        }
    }
    function handleCoords(e) {
        e.preventDefault();
        const lat = Number(coords.lat), lon = Number(coords.lon);
        if (coords.lat === '' || coords.lon === '' || isNaN(lat) || isNaN(lon)) {
            setError('Enter both latitude and longitude as numbers.');
            setStatus('error');
            return;
        }
        if (lat < -90 || lat > 90) {
            setError('Latitude must be between -90 and 90.');
            setStatus('error');
            return;
        }
        if (lon < -180 || lon > 180) {
            setError('Longitude must be between -180 and 180.');
            setStatus('error');
            return;
        }
        setPlace({ name: lat.toFixed(4) + ', ' + lon.toFixed(4), lat, lon });
    }
    function handleMyLocation() {
        if (!navigator.geolocation) {
            setError('Your browser cannot share its location.');
            setStatus('error');
            return;
        }
        navigator.geolocation.getCurrentPosition((pos) => setPlace({ name: 'Your location', lat: +pos.coords.latitude.toFixed(4), lon: +pos.coords.longitude.toFixed(4) }), () => { setError('Location permission was denied.'); setStatus('error'); });
    }
    return (React.createElement("section", { className: "panel weather", "aria-labelledby": "w-title" },
        React.createElement("h2", { id: "w-title" },
            "Weather ",
            React.createElement(WeekBadge, null, "Week 12 Fri \u00B7 useEffect")),
        React.createElement("div", { className: "filters", role: "group", "aria-label": "Search by" },
            React.createElement("button", { type: "button", "aria-pressed": mode === 'city', onClick: () => setMode('city') }, "City name"),
            React.createElement("button", { type: "button", "aria-pressed": mode === 'coords', onClick: () => setMode('coords') }, "Latitude + longitude"),
            React.createElement("button", { type: "button", onClick: handleMyLocation }, "\uD83D\uDCCD My location")),
        mode === 'city' ? (React.createElement("form", { className: "inline-form", onSubmit: searchCity },
            React.createElement("label", { htmlFor: "w-city", className: "sr-only" }, "City"),
            React.createElement("input", { id: "w-city", value: city, onChange: (e) => setCity(e.target.value), placeholder: "e.g. Ulaanbaatar" }),
            React.createElement("button", { className: "btn", type: "submit" }, "Search"))) : (React.createElement("form", { className: "inline-form", onSubmit: handleCoords, noValidate: true },
            React.createElement("label", { htmlFor: "w-lat" }, "Lat"),
            React.createElement("input", { id: "w-lat", type: "number", step: "any", min: "-90", max: "90", value: coords.lat, onChange: (e) => setCoords({ ...coords, lat: e.target.value }), placeholder: "37.45" }),
            React.createElement("label", { htmlFor: "w-lon" }, "Lon"),
            React.createElement("input", { id: "w-lon", type: "number", step: "any", min: "-180", max: "180", value: coords.lon, onChange: (e) => setCoords({ ...coords, lon: e.target.value }), placeholder: "127.13" }),
            React.createElement("button", { className: "btn", type: "submit" }, "Show"))),
        React.createElement("div", { className: "weather-now", "aria-live": "polite" },
            React.createElement("p", { className: "muted" },
                place.name,
                " \u00B7 ",
                place.lat,
                ", ",
                place.lon),
            status === 'loading' && React.createElement("p", { className: "muted" }, "Loading weather\u2026"),
            status === 'error' && React.createElement("p", { className: "err" }, error),
            status === 'ready' && weather && (React.createElement("p", { className: "temp" },
                React.createElement("strong", null,
                    weather.temperature_2m,
                    " \u00B0C"),
                " ",
                WEATHER_CODES[weather.weather_code] || 'Unknown',
                " \u00B7 wind ",
                weather.wind_speed_10m,
                " km/h")))));
}
function Home() {
    usePageTitle('Home');
    const techCount = new Set(PROJECTS.flatMap((p) => p.tech)).size;
    return (React.createElement(React.Fragment, null,
        React.createElement("section", { className: "hero" },
            React.createElement("p", { className: "eyebrow" },
                PROFILE.major,
                " student \u00B7 Gachon University"),
            React.createElement("h1", null,
                "Hi, I'm ",
                PROFILE.name,
                "."),
            React.createElement("p", { className: "lead" },
                PROFILE.bio,
                " This page collects what I built in Web Programming (K0126002)."),
            React.createElement("div", { className: "cta" },
                React.createElement(Link, { className: "btn", to: "/projects" }, "See my projects"),
                React.createElement(Link, { className: "btn ghost", to: "/about" }, "About me"),
                React.createElement("a", { className: "btn ghost", href: HUB }, "Homework hub"))),
        React.createElement("section", { className: "stats", "aria-label": "At a glance" },
            React.createElement(StatCard, { value: PROJECTS.length, label: "projects" }),
            React.createElement(StatCard, { value: techCount, label: "technologies" }),
            React.createElement(StatCard, { value: COURSE_WEEKS, label: "weeks of web programming" })),
        React.createElement(WeatherWidget, null),
        React.createElement("section", { className: "panel" },
            React.createElement("h2", null, "Course weeks on this page"),
            React.createElement("ul", { className: "learned" }, WEEK_MAP.map((w) => React.createElement("li", { key: w.week },
                React.createElement("strong", null, w.week),
                " \u00B7 ",
                w.what))))));
}
