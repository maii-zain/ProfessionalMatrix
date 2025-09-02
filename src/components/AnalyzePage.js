// src/components/AnalyzePage.js
import React, { useEffect, useState, useMemo } from "react";
import Header from "./header";
import Footer from "./footer";
import { FaBars, FaTimes } from "react-icons/fa";
import UserSidebar from "./UserSidebar";
import { useNavigate } from "react-router-dom";

const API_BASE =
  (process.env.REACT_APP_API_BASE?.replace(/\/$/, "")) || "http://localhost:8000";

function useWindowSize() {
  const getSize = () => ({
    width: typeof window !== "undefined" ? window.innerWidth : 1024,
    height: typeof window !== "undefined" ? window.innerHeight : 768,
  });
  const [size, setSize] = useState(getSize());
  useEffect(() => {
    const onResize = () => setSize(getSize());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return size;
}

export default function AnalyzePage() {
  const [rgbImages, setRgbImages] = useState([]);
  const [thermalImages, setThermalImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { width } = useWindowSize();
  const isMobile = width < 768;
  const navigate = useNavigate();

  // جاي من Stripe: /analyze?session_id=cs_test_...
  const sessionId = useMemo(() => {
    const p = new URLSearchParams(window.location.search);
    return p.get("session_id") || "";
  }, []);

  const handleRgbUpload = (e) => {
    const files = Array.from(e.target.files || []);
    setRgbImages(files.map((file) => ({ file, preview: URL.createObjectURL(file) })));
  };
  const handleThermalUpload = (e) => {
    const files = Array.from(e.target.files || []);
    setThermalImages(files.map((file) => ({ file, preview: URL.createObjectURL(file) })));
  };

  // التحليل "زي ما كان الأول": POST /api/analyze/ ومعاه الصور + session_id
  const handleAnalyze = async () => {
    if (!sessionId) {
      // لو حد حاول يحلل من غير دفع، وديه على الدفع
      window.location.href = "/checkout";
      return;
    }
    if (rgbImages.length === 0 || thermalImages.length === 0) return;

    setLoading(true);
    try {
      const fd = new FormData();
      rgbImages.forEach((img) => fd.append("rgb_images", img.file));
      thermalImages.forEach((img) => fd.append("thermal_images", img.file));
      fd.append("session_id", sessionId);

      const resp = await fetch(`${API_BASE}/api/analyze/`, { method: "POST", body: fd });

      const text = await resp.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        data = { error: text || `HTTP ${resp.status}` };
      }
      if (!resp.ok) throw new Error(data?.error || `Server error: ${resp.status}`);

      // نجاح → روح صفحة النتيجة
      navigate(`/prediction?session_id=${encodeURIComponent(sessionId)}`);
    } catch (err) {
      console.error("Analyze error:", err);
      alert(`❌ ${err.message || err}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <Header />
      <div style={styles.container}>
        {!isMobile && <UserSidebar />}

        <main style={styles.content}>
          <div style={styles.headerRow}>
            {isMobile && (
              <button
                aria-label="Open menu"
                onClick={() => setDrawerOpen(true)}
                style={styles.iconBtn}
              >
                <FaBars />
              </button>
            )}
            <div>
              <h2 style={styles.title}>📷 Upload Images for Analysis</h2>
              {!sessionId ? (
                <p style={{ ...styles.subtitle, color: "#B00020" }}>
                  You need to pay first.{" "}
                  <a href="/checkout" style={styles.linkBtn}>
                    Go to payment →
                  </a>
                </p>
              ) : (
                <p style={styles.subtitle}>
                  Payment session detected. You can upload your images now.
                </p>
              )}
            </div>
          </div>

          <div style={styles.uploadContainer}>
            <div style={styles.column}>
              <h3 style={styles.sectionTitle}>RGB Images</h3>
              <label style={styles.uploadBox}>
                {rgbImages.length ? (
                  <div style={styles.previewGrid}>
                    {rgbImages.map((img, i) => (
                      <img key={i} src={img.preview} alt="RGB" style={styles.preview} />
                    ))}
                  </div>
                ) : (
                  <span style={styles.uploadText}>Click or Drag & Drop RGB Images</span>
                )}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleRgbUpload}
                  style={{ display: "none" }}
                />
              </label>
            </div>

            <div style={styles.column}>
              <h3 style={styles.sectionTitle}>Thermal Images</h3>
              <label style={styles.uploadBox}>
                {thermalImages.length ? (
                  <div style={styles.previewGrid}>
                    {thermalImages.map((img, i) => (
                      <img key={i} src={img.preview} alt="Thermal" style={styles.preview} />
                    ))}
                  </div>
                ) : (
                  <span style={styles.uploadText}>
                    Click or Drag & Drop Thermal Images
                  </span>
                )}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleThermalUpload}
                  style={{ display: "none" }}
                />
              </label>
            </div>
          </div>

          <button
            style={{
              ...styles.button,
              background:
                sessionId && rgbImages.length && thermalImages.length
                  ? "#455A64"
                  : "#ccc",
              cursor:
                sessionId && rgbImages.length && thermalImages.length
                  ? "pointer"
                  : "not-allowed",
            }}
            disabled={!sessionId || !rgbImages.length || !thermalImages.length || loading}
            onClick={handleAnalyze}
          >
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </main>
      </div>

      {isMobile && drawerOpen && (
        <div style={styles.drawerBackdrop} onClick={() => setDrawerOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            style={styles.drawer}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={styles.drawerHeader}>
              <span style={{ fontWeight: 700 }}>Navigation</span>
              <button
                aria-label="Close"
                onClick={() => setDrawerOpen(false)}
                style={styles.iconBtn}
              >
                <FaTimes />
              </button>
            </div>
            <div style={{ overflowY: "auto", flex: 1 }}>
              <UserSidebar />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

const styles = {
  wrapper: { display: "flex", flexDirection: "column", minHeight: "100vh", background: "#ECEFF1" },
  container: { flex: 1, display: "flex" },
  content: { flex: 1, padding: 20, maxWidth: 1400, margin: "0 auto", textAlign: "center" },
  headerRow: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16 },
  title: { fontSize: "1.6rem", margin: 0, color: "#37474F" },
  subtitle: { margin: "6px 0 0", color: "#616161" },
  linkBtn: { textDecoration: "none", border: "1px solid #E3E8EF", padding: "4px 8px", borderRadius: 8, background: "#F5F7F9", color: "#333" },
  uploadContainer: { display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center", marginBottom: 30 },
  column: { flex: "1 1 300px", maxWidth: 420 },
  sectionTitle: { fontSize: "1.1rem", color: "#37474F", marginBottom: 10, fontWeight: 700, textAlign: "left" },
  uploadBox: { border: "2px dashed #90A4AE", borderRadius: 12, padding: 20, minHeight: 200, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#fff", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", cursor: "pointer", textAlign: "center", transition: "0.3s" },
  uploadText: { color: "#616161" },
  previewGrid: { display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" },
  preview: { width: 100, height: 100, objectFit: "cover", borderRadius: 10, boxShadow: "0 2px 6px rgba(0,0,0,0.1)" },
  button: { padding: "12px 24px", color: "white", fontSize: "1rem", border: "none", borderRadius: 8, transition: "0.3s", boxShadow: "0 4px 10px rgba(0,0,0,0.2)" },
  iconBtn: { display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 38, height: 38, borderRadius: 10, background: "#F5F7F9", border: "1px solid #E3E8EF", cursor: "pointer" },
  drawerBackdrop: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 50, display: "flex" },
  drawer: { background: "#fff", width: "82%", maxWidth: 340, height: "100%", boxShadow: "0 10px 30px rgba(0,0,0,0.2)", display: "flex", flexDirection: "column" },
  drawerHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: 12, borderBottom: "1px solid #E3E8EF" },
};
