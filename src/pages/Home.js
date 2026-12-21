import { useEffect, useState } from 'react'
import MovieCard from '../components/MovieCard'
import { appelOmdb } from '../api'

const IDS_TENDANCE = ['tt0111161', 'tt0068646', 'tt0468569', 'tt0167260']

export default function Home() {
  const [films, setFilms] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    Promise.all(IDS_TENDANCE.map((id) => appelOmdb({ i: id })))
      .then(setFilms)
      .catch((e) => setErreur(e.message))
      .finally(() => setChargement(false))
  }, [])

  return (
    <section>
      <h1>Films en tendance</h1>
      {chargement && <p>Chargement...</p>}
      {erreur && <p className="erreur">{erreur}</p>}
      <div className="grille">
        {films.map((film) => <MovieCard key={film.imdbID} movie={film} />)}
      </div>
    </section>
  )
}
