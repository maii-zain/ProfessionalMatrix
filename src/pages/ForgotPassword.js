import React, { useState } from "react";
import Header from "../components/header";
import Footer from "../components/footer";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await fetch("http://localhost:8000/api/users/password-reset/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      // نفس الرسالة سواء ok أو لا (اتساق مع الباك إند)
      setDone(true);
    } catch {
      setErr("Network error. Try again.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#ECEFF1", display: "flex", flexDirection: "column" }}>
      <Header />
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
        <div style={{ background: "#fff", borderRadius: 15, padding: 30, width: 420, boxShadow: "0 8px 25px rgba(0,0,0,0.15)" }}>
          <h2 style={{ marginBottom: 10, color: "#37474F" }}>Reset your password</h2>
          <p style={{ color: "#616161", marginBottom: 20 }}>Enter your email to receive a reset link.</p>

          {done ? (
            <div style={{ background: "#E8F5E9", color: "#2E7D32", padding: 12, borderRadius: 8 }}>
              If the email exists, you'll receive a reset link shortly.
            </div>
          ) : (
            <form onSubmit={submit} style={{ display: "grid", gap: 12 }}>
              <input type="email" required placeholder="Email address"
                     value={email} onChange={(e) => setEmail(e.target.value)}
                     style={{ padding: 12, border: "1px solid #ccc", borderRadius: 8 }} />
              <button type="submit" style={{ padding: 12, borderRadius: 8, border: "none", background: "#455A64", color: "#fff" }}>
                Send reset link
              </button>
            </form>
          )}
          {err && <div style={{ marginTop: 10, background: "#ffebee", color: "#c62828", padding: 10, borderRadius: 8 }}>{err}</div>}
        </div>
      </div>
      <Footer />
    </div>
  );
}
