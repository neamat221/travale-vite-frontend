import { Component } from "react";
import { AlertTriangle, RefreshCcw, Home } from "lucide-react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught:", error, info?.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  handleHome = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f6f5ef",
          padding: "40px",
          fontFamily: '"DM Sans", sans-serif',
        }}>
          <div style={{
            background: "#fff",
            borderRadius: "18px",
            padding: "50px 40px",
            maxWidth: "480px",
            width: "100%",
            textAlign: "center",
            boxShadow: "0 12px 40px rgba(0,0,0,.08)",
          }}>
            <div style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "#fef2e8",
              display: "inline-grid",
              placeItems: "center",
              marginBottom: "24px",
            }}>
              <AlertTriangle size={28} color="#ef7d4b" />
            </div>
            <h2 style={{ margin: "0 0 12px", fontSize: "24px", letterSpacing: "-1px", color: "#17201c" }}>
              Something went wrong
            </h2>
            <p style={{ margin: "0 0 30px", fontSize: "14px", color: "#6d7772", lineHeight: "1.6" }}>
              An unexpected error occurred. Please try again or go back to the home page.
            </p>
            {this.state.error && (
              <details style={{
                textAlign: "left",
                background: "#f6f5ef",
                borderRadius: "10px",
                padding: "14px",
                marginBottom: "24px",
                fontSize: "12px",
                color: "#6d7772",
                fontFamily: "monospace",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}>
                <summary style={{ cursor: "pointer", fontWeight: 600, marginBottom: "8px" }}>
                  Error details
                </summary>
                {this.state.error.message}
              </details>
            )}
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button
                onClick={this.handleReset}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#17201c",
                  color: "#fff",
                  border: "none",
                  borderRadius: "25px",
                  padding: "12px 22px",
                  fontSize: "13px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <RefreshCcw size={16} /> Try Again
              </button>
              <button
                onClick={this.handleHome}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#fff",
                  color: "#17201c",
                  border: "1px solid #e6e6df",
                  borderRadius: "25px",
                  padding: "12px 22px",
                  fontSize: "13px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <Home size={16} /> Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
