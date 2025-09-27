import { Link } from 'react-router-dom'
import logo  from '../assets/netflix.png'
import perfil  from '../assets/perfil.jpg'
import '../styles/Navbar.css'

export const Navbar = () => {
  return (
    <header className='nf-header'>
        <div className="logo">
            <img src={logo} alt="Logo Netflixs" />
        </div>

        <nav>
            <ul>
                <li><Link to="/" >Inicio</Link></li>
                <li><Link to="/series">Series TV</Link></li>
                <li><Link to="/movies">Peliculas</Link></li>
                <li><Link to="/myList">Mi lista</Link></li>
                <li><Link to="">Novedades mas vistas</Link></li>
            </ul>
        </nav>

        <div className="nf-items">
            <Link to="/search"><i className="bi bi-search"></i></Link>
            <Link to=""><i className="bi bi-bell-fill"></i></Link>
            <img src={perfil} alt="Perfil" />
        </div>
    </header>
  )
}
