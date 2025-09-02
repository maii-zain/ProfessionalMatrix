// src/components/SignUp.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./header";
import Footer from "./footer";

export default function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:8000/api/users/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          full_name: formData.fullName,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        navigate("/login");
      } else {
        setError(JSON.stringify(data));
      }
    } catch (err) {
      setError("Connection error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <Header />

      <div style={styles.page}>
        <div style={styles.imageCard}></div>

        <div style={styles.formCard}>
          <div style={styles.logo}>🌍</div>
          <h2 style={styles.title}>Join GIS Innovation Hub</h2>
          <p style={styles.subtitle}>
            Access AI-powered analytics across 12 national projects
          </p>

          {error && (
            <div style={{ color: "red", marginBottom: 12 }}>{error}</div>
          )}

          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              style={styles.input}
              required
            />
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              style={styles.input}
              required
            />
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              style={styles.input}
              required
            />

            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? "Signing up..." : "Sign Up"}
            </button>
          </form>

          <p style={styles.switchText}>
            Already have an account?{" "}
            <a href="/login" style={styles.switchLink}>
              Login
            </a>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}


const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    background: "transparent",
  },
  page: {
    flex: 1,
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: "30px",
    padding: "40px",
    background: "#ECEFF1",
  },
  imageCard: {
    flex: "1 1 400px",
    maxWidth: "450px",
    minWidth: "300px",
    height: "600px",
    backgroundImage: "url('/GISImgs/sign.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
  },
  formCard: {
    flex: "1 1 400px",
    maxWidth: "450px",
    minWidth: "300px",
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
    textAlign: "center",
  },
  logo: { fontSize: "3rem", marginBottom: "10px" },
  title: { fontSize: "1.8rem", marginBottom: "8px", color: "#37474F" },
  subtitle: { fontSize: "0.95rem", color: "#616161", marginBottom: "20px" },
  form: { display: "flex", flexDirection: "column" },
  input: {
    margin: "10px 0",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #B0BEC5",
    fontSize: "1rem",
    outline: "none",
    transition: "0.3s",
  },
  button: {
    padding: "14px",
    background: "linear-gradient(45deg, #455A64, #607D8B)",
    color: "white",
    fontSize: "1rem",
    fontWeight: "bold",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    marginTop: "15px",
    transition: "0.3s",
  },
  switchText: { marginTop: "15px", fontSize: "0.9rem", color: "#555" },
  switchLink: {
    color: "#455A64",
    fontWeight: "bold",
    cursor: "pointer",
    textDecoration: "none",
  },
};
