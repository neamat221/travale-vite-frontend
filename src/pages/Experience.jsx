import { Globe2, Heart, ShieldCheck } from "lucide-react";
import ImageWithFallback from "../components/ImageWithFallback";

export default function Experience() {
  return (
    <main className="experience section">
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
    </main>
  );
}
