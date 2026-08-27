import { Link } from "react-router-dom";
import { MapPinOff } from "lucide-react";

export default function NotFound() {
  return (
    <main className="section">
      <div className="container" style={{ textAlign: "center", padding: "80px 0" }}>
        <div style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          background: "#fef2e8",
          display: "inline-grid",
          placeItems: "center",
          marginBottom: "28px",
        }}>
          <MapPinOff size={36} color="#ef7d4b" />
        </div>
        <h2 style={{ margin: "0 0 12px", fontSize: "44px", letterSpacing: "-1.8px" }}>404</h2>
        <p style={{ margin: "0 0 8px", fontSize: "18px", fontWeight: 600 }}>Page not found</p>
        <p style={{ margin: "0 0 30px", color: "var(--muted)", fontSize: "15px" }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="search-btn"
          style={{ textDecoration: "none", display: "inline-flex" }}
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
