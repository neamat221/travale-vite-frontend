import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  return (
    <main className="cta section">
      <div className="container cta-inner">
        <div>
          <p className="kicker">READY WHEN YOU ARE</p>
          <h2>Where will you go next?</h2>
          <p>Start planning your next story today. Travale connects you with handpicked destinations, trusted partners, and personalized recommendations.</p>
        </div>
        <button onClick={() => navigate("/destinations")}>Plan my trip <ArrowRight size={18} /></button>
      </div>
    </main>
  );
}
