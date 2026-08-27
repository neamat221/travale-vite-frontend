import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Heart, MapPin, Star } from "lucide-react";
import { destinations } from "../data/destinations";
import { useLiked } from "../App";
import ImageWithFallback from "../components/ImageWithFallback";

export default function DestinationDetail() {
  const { slug } = useParams();
  const { liked, toggleLike } = useLiked();
  const dest = destinations.find(d => d.slug === slug);

  if (!dest) {
    return (
      <main className="section">
        <div className="container">
          <h2>Destination not found</h2>
          <Link to="/destinations">&larr; Back to destinations</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="section">
      <div className="container">
        <Link to="/destinations" className="back-link"><ArrowLeft size={18} /> Back to destinations</Link>

        <div className="detail-hero">
          <ImageWithFallback src={dest.image} alt={dest.name} className="detail-image" />
          <div className="detail-info">
            <h1>{dest.name}</h1>
            <p className="detail-meta">
              <Star size={16} fill="currentColor" /> {dest.rating} &nbsp;
              <MapPin size={16} /> From {dest.price}
            </p>
            <p className="detail-desc">{dest.description}</p>
            <div className="detail-actions">
              <button
                className={"heart-btn large " + (liked.includes(dest.name) ? "active" : "")}
                onClick={() => toggleLike(dest.name)}
              >
                <Heart size={22} fill={liked.includes(dest.name) ? "currentColor" : "none"} />
                {liked.includes(dest.name) ? "Saved" : "Save"}
              </button>
              <button className="search-btn">Book now</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
