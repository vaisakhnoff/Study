const BASE_URL = 'https://api.themoviedb.org/3';

const TOKEN = `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`;

const cache = new Map();

export async function fetchTMDB(
  path,
  { cacheResponse = true, timeout = 8000 } = {}
) {
  const url = `${BASE_URL}${path}`;

  if (cacheResponse && cache.has(url)) {
    return cache.get(url);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: TOKEN,
      },
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`TMDB Error: ${res.status}`);
    }

    const data = await res.json();
    if (cacheResponse) cache.set(url, data);
    return data;
  } finally {
    clearTimeout(timer);
  }
}

export function clearTMDBCache() {
  cache.clear();
}
