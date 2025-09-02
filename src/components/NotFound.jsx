// src/pages/NotFound.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";

export default function NotFound() {
  const navigate = useNavigate();
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    setIsAuthed(!!localStorage.getItem("access"));
    inject404Keyframes();
  }, []);

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  return (
    <div style={styles.wrapper}>
      <Header />

      <main style={styles.main}>
        <div aria-hidden style={{ ...styles.blob, ...styles.blob1 }} />
        <div aria-hidden style={{ ...styles.blob, ...styles.blob2 }} />

        <section style={styles.card}>
          <div style={styles.badge}>404</div>
          <h1 style={styles.title}>Page not found</h1>
          <p style={styles.text}>
            The page you’re looking for doesn’t exist, was moved, or the URL has a typo.
          </p>

          <div style={styles.actions}>
            <button onClick={goBack} style={{ ...styles.btn, ...styles.btnGhost }}>
              Go Back
            </button>
            <Link to="/" style={{ ...styles.btn, background: "#093FB4", color: "#fff" }}>
              Home
            </Link>
            {isAuthed ? (
              <Link
                to="/user-dashboard"
                style={{ ...styles.btn, background: "#2E7D32", color: "#fff" }}
              >
                Dashboard
              </Link>
            ) : (
              <Link to="/login" style={{ ...styles.btn, background: "#455A64", color: "#fff" }}>
                Login
              </Link>
            )}
          </div>

          <div style={styles.links}>
            <Link to="/signup" style={styles.link}>Create an account</Link>
            <span style={styles.sep}>•</span>
            <Link to="/docs" style={styles.link}>Docs</Link>
            <span style={styles.sep}>•</span>
            <a href="mailto:contact@saudiaispace.com" style={styles.link}>Contact support</a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const styles = {
  wrapper: { display: "flex", flexDirection: "column", minHeight: "100vh", background: "#0b1220", color: "#dfe7ef" },
  main: { position: "relative", flex: 1, display: "grid", placeItems: "center", padding: "32px", overflow: "hidden" },

  blob: {
    position: "absolute",
    filter: "blur(60px)",
    opacity: 0.45,
    animation: "blobFloat 16s ease-in-out infinite",
    width: 320,
    height: 320,
    borderRadius: "50%",
  },
  blob1: { background: "linear-gradient(135deg,#093FB4,#2E7D32)", top: -40, left: -40 },
  blob2: { background: "linear-gradient(135deg,#6D4C41,#1E88E5)", bottom: -60, right: -60, animationDelay: "-8s" },

  card: {
    position: "relative",
    width: "min(680px, 96vw)",
    borderRadius: 16,
    padding: "36px 28px",
    backdropFilter: "blur(10px)",
    background: "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.05))",
    border: "1px solid rgba(255,255,255,0.12)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
    textAlign: "center",
  },

  badge: {
    display: "inline-block",
    fontWeight: 900,
    letterSpacing: 2,
    fontSize: 56,
    lineHeight: 1,
    padding: "6px 16px",
    borderRadius: 14,
    marginBottom: 10,
    background: "linear-gradient(90deg,#8ab4ff,#b2f7b0)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
    textShadow: "0 0 16px rgba(146,197,255,0.4)",
  },
  title: { margin: "4px 0 8px", fontSize: 28, fontWeight: 800 },
  text: { margin: "0 auto 18px", maxWidth: 520, color: "#a9b5c4", lineHeight: 1.6 },

  actions: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, marginTop: 6 },
  btn: {
    display: "inline-block",
    padding: "10px 14px",
    borderRadius: 10,
    textDecoration: "none",
    border: "1px solid rgba(255,255,255,0.18)",
    transition: "transform .15s ease, opacity .2s",
    fontWeight: 600,
  },
  btnGhost: { background: "transparent", color: "#dfe7ef" },

  links: { marginTop: 14, display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", alignItems: "center", color: "#9fb0c2" },
  link: { color: "#9ac5ff", textDecoration: "none" },
  sep: { opacity: 0.5 },
};

// inject keyframes once
function inject404Keyframes() {
  const id = "nf-blob-anim";
  if (typeof document === "undefined" || document.getElementById(id)) return;
  const s = document.createElement("style");
  s.id = id;
  s.innerHTML = `@keyframes blobFloat{
    0%,100%{transform:translate(0,0) scale(1)}
    25%{transform:translate(20px,-10px) scale(1.05)}
    50%{transform:translate(0px,10px) scale(0.98)}
    75%{transform:translate(-20px,-6px) scale(1.03)}
  }`;
  document.head.appendChild(s);
}
