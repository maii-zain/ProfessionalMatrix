// src/components/PredictionPage.js
import React, { useEffect, useState, useCallback } from "react";
import Header from "./header";
import Footer from "./footer";

const API_BASE =
  process.env.REACT_APP_API_BASE?.replace(/\/$/, "") || "http://localhost:8000";

export default function PredictionPage() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [debug, setDebug] = useState(null);

  const readSessionId = () => new URLSearchParams(window.location.search).get("session_id");

  const fetchPrediction = useCallback(async () => {
    setLoading(true); setPrediction(null); setDebug(null);
    try {
      const sessionId = readSessionId();
      if (!sessionId) { setPrediction({ error: "No session_id found in URL" }); return; }

      const resp = await fetch(
        `${API_BASE}/api/analyze/prediction/?session_id=${encodeURIComponent(sessionId)}`
      );

      const text = await resp.text();
      let data; try { data = JSON.parse(text); } catch { data = { error: text || `HTTP ${resp.status}` }; }

      if (!resp.ok) { setDebug(data?.trace || null); throw new Error(data?.error || `Server error: ${resp.status}`); }
      setPrediction(data);
    } catch (err) {
      setPrediction({ error: String(err.message || err) });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchPrediction(); }, [fetchPrediction]);

  const sessionId = readSessionId();

  return (
    <div style={styles.wrapper}>
      <Header />
      <main style={styles.main}>
        <div style={styles.card}>
          <div style={styles.headerRow}>
            <div>
              <h2 style={styles.title}>🌴 Prediction Result</h2>
              <p style={styles.sub}>
                session_id: <code style={styles.code}>{sessionId || "—"}</code>
              </p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <a href="/analyze" style={styles.linkBtn}>← Back to Analyze</a>
              <button onClick={fetchPrediction} style={styles.primaryBtn}>Retry</button>
            </div>
          </div>

          {loading && <p style={styles.muted}>Loading prediction...</p>}

          {!loading && prediction?.error && (
            <div style={styles.errorBox}>
              <strong>Error:</strong> {prediction.error}
              {debug && (
                <details style={{ marginTop: 8 }}>
                  <summary>Debug trace (dev)</summary>
                  <pre style={styles.pre}>{debug}</pre>
                </details>
              )}
            </div>
          )}

          {!loading && !prediction?.error && (
            <>
              <p style={styles.resultText}>
                <strong>Result:</strong>{" "}
                <span style={styles.badge}>{prediction?.result ?? "—"}</span>
              </p>
              <div style={styles.images}>
                {prediction?.rgb_image && (
                  <figure style={styles.fig}>
                    <img src={prediction.rgb_image} alt="RGB" style={styles.img} />
                    <figcaption style={styles.cap}>RGB</figcaption>
                  </figure>
                )}
                {prediction?.thermal_image && (
                  <figure style={styles.fig}>
                    <img src={prediction.thermal_image} alt="Thermal" style={styles.img} />
                    <figcaption style={styles.cap}>Thermal</figcaption>
                  </figure>
                )}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

const styles = {
  wrapper:{display:"flex",minHeight:"100vh",flexDirection:"column",background:"#ECEFF1"},
  main:{flex:1,padding:20,display:"flex",alignItems:"flex-start",justifyContent:"center"},
  card:{width:"100%",maxWidth:900,background:"#fff",borderRadius:12,boxShadow:"0 6px 16px rgba(0,0,0,0.1)",padding:20},
  headerRow:{display:"flex",gap:12,alignItems:"center",justifyContent:"space-between",marginBottom:12,flexWrap:"wrap"},
  title:{margin:0,color:"#37474F"}, sub:{margin:"6px 0 0",color:"#616161"},
  code:{background:"#F5F7F9",border:"1px solid #E3E8EF",padding:"2px 6px",borderRadius:6},
  linkBtn:{textDecoration:"none",background:"#F5F7F9",border:"1px solid #E3E8EF",color:"#333",padding:"8px 12px",borderRadius:8},
  primaryBtn:{background:"#093FB4",color:"#fff",border:"none",padding:"8px 12px",borderRadius:8,cursor:"pointer"},
  muted:{color:"#7A7A7A"},
  errorBox:{background:"#FFF4F4",border:"1px solid #F1C0C0",color:"#B00020",padding:12,borderRadius:8},
  pre:{whiteSpace:"pre-wrap",background:"#fafafa",border:"1px solid #eee",padding:10,borderRadius:6,marginTop:6,fontSize:12,lineHeight:1.4},
  resultText:{fontSize:"1.1rem",margin:"8px 0 16px",color:"#37474F"},
  badge:{display:"inline-block",background:"#E8EEF9",color:"#093FB4",border:"1px solid #D6E1FB",padding:"2px 10px",borderRadius:999,fontWeight:600},
  images:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:16},
  fig:{margin:0,textAlign:"center"},
  img:{width:"100%",height:220,objectFit:"cover",borderRadius:10,boxShadow:"0 4px 12px rgba(0,0,0,0.08)"},
  cap:{marginTop:6,color:"#616161",fontSize:14},
};
