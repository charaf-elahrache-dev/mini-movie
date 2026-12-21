import { Link } from 'react-router-dom'

export default function MovieCard({ movie }) {
  return (
    <Link className="card" to={`/movie/${movie.imdbID}`}>
      {movie.Poster !== 'N/A'
        ? <img src={movie.Poster} alt={`Affiche de ${movie.Title}`} />
        : <div className="sans-affiche">Pas d’affiche</div>}
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
    </Link>
  )
}
