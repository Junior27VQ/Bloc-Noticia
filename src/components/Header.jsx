import {Link} from "react-router-dom"
import './Header.css'

function Header() {
    return(
        <nav className="navbar">
            <span className="navbar-logo">Bloc de Noticias</span>
            <div className="navbar-links">
                <Link to="/inicio" className="nav-link">🏠 Inicio</Link>
                <Link to="/reciente" className="nav-link">🔥 Reciente</Link>
                <Link to="/politica" className="nav-link">⚖️ Política</Link>
                <Link to="/seguridad" className="nav-link">🛡️ Seguridad</Link>
                <Link to="/mundo" className="nav-link">🌍 Mundo</Link>
            </div>
            <div className="buscador-area">
                <input 
                    type="text" 
                    placeholder="Buscar tema..." 
                    onChange={(e) => onBuscar(e.target.value)} 
                />
            </div>
        </nav>
    )
}
export default Header;