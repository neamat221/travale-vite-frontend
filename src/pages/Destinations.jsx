import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, MapPin, Search, Star } from "lucide-react";
import { destinations } from "../data/destinations";
import { useLiked } from "../App";
import ImageWithFallback from "../components/ImageWithFallback";

export default function Destinations() {
  const { liked, toggleLike } = useLiked();
  const [search, setSearch] = useState("");

  const filtered = destinations.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="kicker">EXPLORE THE WORLD</p>
            <h2>All destinations</h2>
          </div>
          <div className="mini-search">
            <Search size={17} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Filter destinations" />
          </div>
        </div>

        <div className="destination-grid">
          {filtered.map((d) => (
            <article className="destination-card" key={d.name}>
              <Link to={`/destinations/${d.slug}`}>
                <div className="image-wrap">
                  <ImageWithFallback src={d.image} alt={d.name} />
                  <button
                    className={"heart-btn " + (liked.includes(d.name) ? "active" : "")}
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleLike(d.name); }}
                    aria-label="Favorite"
                  >
                    <Heart size={18} fill={liked.includes(d.name) ? "currentColor" : "none"} />
                  </button>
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
      </div>
    </main>
  );
}
