import { Plane } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <div className="brand footer-brand">
          <span className="brand-mark"><Plane size={17} /></span>Travale
        </div>
        <p>&copy; 2026 Travale. Explore freely.</p>
        <div className="footer-links">
          <Link to="/about">Privacy</Link>
          <Link to="/about">Terms</Link>
          <Link to="/about">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
