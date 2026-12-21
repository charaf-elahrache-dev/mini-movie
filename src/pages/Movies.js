import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SearchForm from '../components/SearchForm'
import MovieCard from '../components/MovieCard'
import { appelOmdb } from '../api'

export default function Movies() {
  // Le terme reste dans l'URL : la recherche est conservée au retour
  const [searchParams, setSearchParams] = useSearchParams()
  const terme = searchParams.get('s') || ''
  const [films, setFilms] = useState([])
  const [chargement, setChargement] = useState(false)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    setFilms([])
    setErreur('')
    if (!terme) {
      setChargement(false)
      return
    }
    let actif = true // ignore les réponses d'une ancienne recherche
    setChargement(true)
    appelOmdb({ s: terme })
      .then((data) => actif && setFilms(data.Search))
      .catch((e) => actif && setErreur(e.message))
      .finally(() => actif && setChargement(false))
    return () => { actif = false }
  }, [terme])

  return (
    <section>
      <h1>Rechercher un film</h1>
      <SearchForm key={terme} valeurInitiale={terme} onSearch={(s) => setSearchParams({ s })} />
      {chargement && <p>Chargement...</p>}
      {erreur && <p className="erreur">{erreur}</p>}
      <div className="grille">
        {films.map((film) => <MovieCard key={film.imdbID} movie={film} />)}
      </div>
    </section>
  )
}
