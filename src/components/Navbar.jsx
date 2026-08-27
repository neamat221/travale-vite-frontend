import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Heart, Menu, X, Plane } from "lucide-react";
import { useLiked } from "../App";

export default function Navbar() {
  const [menu, setMenu] = useState(false);
  const { liked } = useLiked();

  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <span className="brand-mark"><Plane size={19} /></span>
          <span>Travale</span>
        </Link>

        <nav className={menu ? "nav-links open" : "nav-links"}>
          <NavLink to="/" end className={linkClass} onClick={() => setMenu(false)}>Home</NavLink>
          <NavLink to="/destinations" className={linkClass} onClick={() => setMenu(false)}>Destinations</NavLink>
          <NavLink to="/experience" className={linkClass} onClick={() => setMenu(false)}>Experiences</NavLink>
          <NavLink to="/about" className={linkClass} onClick={() => setMenu(false)}>About</NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/favorites" className="icon-btn" aria-label="Favorites">
            <Heart size={19} />
            {liked.length > 0 && <span className="badge">{liked.length}</span>}
          </Link>
          <button className="login">Log in</button>
          <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Menu">
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
