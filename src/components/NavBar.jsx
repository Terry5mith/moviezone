import { Link } from "react-router-dom";
import "../css/Navbar.css";
import logo from '../assets/movie_zone_page_logo.png';

function NavBar() {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/"><img src={logo} alt="Movie Website Logo" width="150px"/></Link>
            </div>
            <div className="navbar-links">
                <Link to="/" className="nav-link">
                    Home
                </Link>

                <Link to="/favorites" className="nav-link">
                    Favorites
                </Link>
            </div>
        </nav>
    );
}

export default NavBar;