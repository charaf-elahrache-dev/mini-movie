import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav>
      <strong>Mini Movies</strong>
      <div>
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/movies">Films</NavLink>
        <NavLink to="/about">À propos</NavLink>
      </div>
    </nav>
  )
}
