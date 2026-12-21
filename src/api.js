const URL_API = 'https://www.omdbapi.com/?apikey=4a3b711b'

export async function appelOmdb(params) {
  const reponse = await fetch(`${URL_API}&${new URLSearchParams(params)}`)
  if (!reponse.ok) throw new Error('Erreur réseau, réessayez.')
  const data = await reponse.json()
  if (data.Response === 'False') throw new Error(data.Error)
  return data
}
