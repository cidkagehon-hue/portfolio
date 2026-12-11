// hooks/useFetch.js: my reusable fetch hook (Week 14 Monday homework)
// Gives back the three states every API call needs: data, loading and error.
// The request is cancelled with an AbortController when the URL changes or the page closes.
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) { setLoading(false); return; }
    const controller = new AbortController();
    setLoading(true);
    setError(null); // reset, or an old error stays on screen
    fetch(url, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then((res) => {
        if (res.status === 403 || res.status === 429) throw new Error('GitHub rate limit reached, please try again in a few minutes.');
        if (res.status === 404) throw new Error('Not found (404).');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((json) => { setData(json); setLoading(false); })
      .catch((err) => {
        if (err.name !== 'AbortError') { setError(err.message); setLoading(false); }
      });
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}
