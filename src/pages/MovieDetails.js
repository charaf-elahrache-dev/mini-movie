import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { appelOmdb } from '../api'

export default function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [film, setFilm] = useState(null)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    setFilm(null)
    setErreur('')
    appelOmdb({ i: id, plot: 'full' })
      .then(setFilm)
      .catch((e) => setErreur(e.message))
  }, [id])

  return (
    <section>
      <button onClick={() => navigate(-1)}>Retour</button>
      {erreur && <p className="erreur">{erreur}</p>}
      {!film && !erreur && <p>Chargement...</p>}
      {film && (
        <div className="details">
          {film.Poster !== 'N/A' && <img src={film.Poster} alt={`Affiche de ${film.Title}`} />}
          <div>
            <h1>{film.Title} ({film.Year})</h1>
            <p><strong>Note IMDb :</strong> {film.imdbRating}</p>
            <p><strong>Genre :</strong> {film.Genre}</p>
            <p><strong>Acteurs :</strong> {film.Actors}</p>
            <p><strong>Synopsis :</strong> {film.Plot}</p>
          </div>
        </div>
      )}
    </section>
  )
}
