const API_KEY = '3d93a716'
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`

export async function omdb(params, signal) {
  const res = await fetch(`${API_URL}&${new URLSearchParams(params)}`, { signal })
  const data = await res.json().catch(() => null)
  if (!res.ok || !data || data.Response === 'False') {
    throw new Error(data?.Error || `Erreur réseau (${res.status})`)
  }
  return data
}
export const appelOmdb = omdb