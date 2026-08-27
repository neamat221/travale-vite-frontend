import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { destinations } from "../data/destinations";
import { useLiked } from "../App";
import ImageWithFallback from "../components/ImageWithFallback";

export default function Favorites() {
  const { liked } = useLiked();
  const saved = destinations.filter(d => liked.includes(d.name));

  return (
    <main className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="kicker">YOUR LIST</p>
            <h2>Saved destinations</h2>
          </div>
        </div>

        {saved.length === 0 ? (
          <div className="empty-state">
            <p>No favorites yet. Browse destinations and heart the ones you love.</p>
            <Link to="/destinations" className="search-btn">Explore destinations</Link>
          </div>
        ) : (
          <div className="destination-grid">
            {saved.map((d) => (
              <article className="destination-card" key={d.name}>
                <Link to={`/destinations/${d.slug}`}>
                  <div className="image-wrap">
                    <ImageWithFallback src={d.image} alt={d.name} />
                    <span className="rating"><Star size={13} fill="currentColor" /> {d.rating}</span>
                  </div>
                  <div className="card-body">
                    <div>
                      <h3>{d.name}</h3>
                      <p><MapPin size={14} /> Explore from {d.price}</p>
                    </div>
                    <span className="round-arrow"><ArrowRight size={18} /></span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
