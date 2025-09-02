import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const uid = params.get("uid");
  const token = params.get("token");

  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr(""); setMsg("");
    if (p1 !== p2) { setErr("Passwords do not match."); return; }

    try {
      const res = await fetch("http://localhost:8000/api/users/password-reset-confirm/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uidb64: uid, token, new_password: p1 }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErr(data?.token || data?.uidb64 || data?.new_password || "Invalid or expired link.");
        return;
      }
      setMsg("Password updated. Redirecting to login…");
      setTimeout(() => navigate("/login"), 1200);
    } catch {
      setErr("Network error. Try again.");
    }
  };

  if (!uid || !token) return <div style={{ padding: 40 }}>Invalid link.</div>;

  return (
    <div style={{ minHeight: "100vh", background: "#ECEFF1", display: "flex", flexDirection: "column" }}>
      <Header />
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
        <div style={{ background: "#fff", borderRadius: 15, padding: 30, width: 420, boxShadow: "0 8px 25px rgba(0,0,0,0.15)" }}>
          <h2 style={{ marginBottom: 10, color: "#37474F" }}>Set a new password</h2>
          <form onSubmit={submit} style={{ display: "grid", gap: 12 }}>
            <input type="password" placeholder="New password" value={p1} onChange={(e)=>setP1(e.target.value)} required
                   style={{ padding: 12, border: "1px solid #ccc", borderRadius: 8 }} />
            <input type="password" placeholder="Confirm password" value={p2} onChange={(e)=>setP2(e.target.value)} required
                   style={{ padding: 12, border: "1px solid #ccc", borderRadius: 8 }} />
            <button type="submit" style={{ padding: 12, borderRadius: 8, border: "none", background: "#455A64", color: "#fff" }}>
              Update password
            </button>
          </form>
          {msg && <div style={{ marginTop: 10, background: "#E8F5E9", color: "#2E7D32", padding: 10, borderRadius: 8 }}>{msg}</div>}
          {err && <div style={{ marginTop: 10, background: "#ffebee", color: "#c62828", padding: 10, borderRadius: 8 }}>{err}</div>}
        </div>
      </div>
      <Footer />
    </div>
  );
}
