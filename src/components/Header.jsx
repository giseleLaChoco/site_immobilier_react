import "./Header.css"
import { Link } from "react-router-dom";

function Header() {
    return ( 
        <header>
            <div className="header-container">
                <div className="logo">
                    Immobilière
                </div>
                <nav>
                    <Link to="/">Accueil</Link>
                    <Link to="/favories">Favoris</Link>
                    <Link to="/contactez-nous">Contact</Link>
                </nav>
            </div>
        </header>
     );
}

export default Header;
