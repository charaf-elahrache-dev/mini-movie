import { useState } from 'react'

export default function SearchForm({ valeurInitiale, onSearch }) {
  const [terme, setTerme] = useState(valeurInitiale)

  function handleSubmit(e) {
    e.preventDefault()
    if (terme.trim()) onSearch(terme.trim())
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={terme}
        onChange={(e) => setTerme(e.target.value)}
        placeholder="Titre du film (ex : batman)"
        aria-label="Titre du film"
      />
      <button type="submit">Rechercher</button>
    </form>
  )
}
