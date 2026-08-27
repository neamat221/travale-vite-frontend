import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight, CalendarDays, Globe2, Heart, MapPin,
  Search, ShieldCheck, Star, Users, Plane
} from "lucide-react";
import { destinations } from "../data/destinations";
import { useLiked } from "../App";
import ImageWithFallback from "../components/ImageWithFallback";

export default function Home() {
  const navigate = useNavigate();
  const { liked, toggleLike } = useLiked();
  const [search, setSearch] = useState("");
  const [destination, setDestination] = useState("");

  const filtered = destinations.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <section id="home" className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="eyebrow"><Globe2 size={16} /> YOUR NEXT ADVENTURE STARTS HERE</div>
          <h1>Travel more.<br /><em>Live more.</em></h1>
          <p>Find beautiful places, unique experiences, and unforgettable journeys — all in one place.</p>

          <div className="search-card">
            <div className="field">
              <MapPin size={19} />
              <div>
                <label>Where to?</label>
                <input value={destination} onChange={e => setDestination(e.target.value)} placeholder="Search destination" />
              </div>
            </div>
            <div className="divider" />
            <div className="field">
              <CalendarDays size={19} />
              <div>
                <label>When?</label>
                <input placeholder="Choose your dates" />
              </div>
            </div>
            <div className="divider" />
            <div className="field">
              <Users size={19} />
              <div>
                <label>Travelers</label>
                <input placeholder="2 travelers" />
              </div>
            </div>
            <button className="search-btn" onClick={() => navigate("/destinations")}>
              <Search size={20} /> Search
            </button>
          </div>

          <div className="hero-trust">
            <span><ShieldCheck size={16} /> Trusted by 2M+ travelers</span>
            <span><Star size={16} fill="currentColor" /> 4.9/5 average rating</span>
          </div>
        </div>
      </section>

      <section id="destinations" className="section destinations">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="kicker">EXPLORE THE WORLD</p>
              <h2>Popular destinations</h2>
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
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="experience section">
        <div className="container experience-inner">
          <div className="experience-copy">
            <p className="kicker">WHY TRAVALE</p>
            <h2>Travel should feel <em>effortless.</em></h2>
            <p>From the first search to the moment you arrive, Travale helps you build trips that match your style, budget, and curiosity.</p>
            <div className="features">
              <div><span><Globe2 /></span><div><h3>Handpicked places</h3><p>Curated destinations chosen for unforgettable experiences.</p></div></div>
              <div><span><ShieldCheck /></span><div><h3>Safe & trusted</h3><p>Reliable partners and support whenever you need it.</p></div></div>
              <div><span><Heart /></span><div><h3>Made for you</h3><p>Personalized recommendations based on what you love.</p></div></div>
            </div>
          </div>
          <div className="experience-image">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85"
              alt="Mountain travel"
            />
            <div className="float-card">
              <div className="avatar-stack"><span>J</span><span>M</span><span>A</span></div>
              <div><strong>Join the community</strong><small>2M+ happy travelers</small></div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="cta">
        <div className="container cta-inner">
          <div>
            <p className="kicker">READY WHEN YOU ARE</p>
            <h2>Where will you go next?</h2>
            <p>Start planning your next story today.</p>
          </div>
          <button onClick={() => navigate("/destinations")}>Plan my trip <ArrowRight size={18} /></button>
        </div>
      </section>
    </main>
  );
}
