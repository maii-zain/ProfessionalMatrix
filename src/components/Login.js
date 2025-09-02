// src/components/Login.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./header";
import Footer from "./footer";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // ✅ لو فيه توكن موجود، امنعي عرض صفحة اللوجين وودّيه للدashboard مباشرة
  useEffect(() => {
    const access = localStorage.getItem("access");
    if (access) {
      const role = localStorage.getItem("role") || "user";
      navigate(role === "admin" ? "/admin-dashboard" : "/user-dashboard", {
        replace: true, // مهم عشان ما يرجعش للّوجين بالباك
      });
    }
  }, [navigate]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ قفل الرجوع بالباك بعد الـLogout (أو أثناء الوقوف على /login بدون توكن)
  useEffect(() => {
    const access = localStorage.getItem("access");
    if (access) return; // لو لسه لوج إن، بلاش نفعل القفل هنا

    const onPopState = (e) => {
      e.preventDefault?.();
      // اعيدي التوجيه لنفس صفحة اللوجين بدل الرجوع لصفحات محمية قديمة من الكاش
      navigate("/login", { replace: true });
    };

    // حيلة بسيطة: ادفعي history state وامسكي حدث الرجوع
    window.history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [navigate]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:8000/api/users/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || data.non_field_errors?.[0] || "Invalid credentials");
        return;
      }

      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);
      localStorage.setItem("full_name", data.user.full_name);
      localStorage.setItem("role", data.user.role);

      // ✅ استخدمي replace عشان ما يرجعش للّوجين بالباك بعد الدخول
      navigate(data.user.role === "admin" ? "/admin-dashboard" : "/user-dashboard", {
        replace: true,
      });
    } catch (err) {
      console.error("Login error:", err);
      setError("Server error. Please try again later.");
    }
  };

  return (
    <div style={styles.wrapper}>
      <Header />

      <div
        style={{
          ...styles.page,
          flexDirection: isMobile ? "column" : "row",
        }}
      >
        {/* ✅ الصورة دايمًا موجودة */}
        <div
          style={{
            ...styles.imageCard,
            width: isMobile ? "100%" : "50%",
            minHeight: isMobile ? "200px" : "400px",
          }}
        ></div>

        <div style={{ ...styles.formCard, width: isMobile ? "100%" : "50%" }}>
          <div style={styles.logo}>🌍</div>
          <h2 style={styles.title}>Login to GIS Innovation Hub</h2>
          <p style={styles.subtitle}>
            Access AI-powered analytics across 12 national projects
          </p>

          {error && <div style={styles.errorBox}>{error}</div>}

          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              style={{ ...styles.input, width: "100%" }}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              style={{ ...styles.input, width: "100%" }}
              required
            />

            <button type="submit" style={{ ...styles.button, width: "100%" }}>
              Login
            </button>
          </form>

          <p style={styles.switchText}>
            <a
              href="/forgot-password"
              style={{ ...styles.switchLink, marginRight: 10 }}
            >
              Forgot password?
            </a>
          </p>

          <p style={styles.switchText}>
            Don’t have an account?{" "}
            <a href="/signup" style={styles.switchLink}>
              Sign Up
            </a>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}

// ✅ Styles
const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    background: "#ECEFF1",
  },
  page: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    gap: "20px",
  },
  imageCard: {
    backgroundImage: "url('/GISImgs/sign.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderRadius: "15px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
  },
  formCard: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
    textAlign: "center",
  },
  logo: { fontSize: "2.5rem", marginBottom: "15px" },
  title: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "#37474F",
  },
  subtitle: { fontSize: "0.9rem", marginBottom: "25px", color: "#616161" },
  errorBox: {
    background: "#ffebee",
    color: "#c62828",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "15px",
    fontSize: "0.9rem",
  },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: {
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "1rem",
    outline: "none",
  },
  button: {
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    fontSize: "1rem",
    background: "#455A64",
    color: "white",
    cursor: "pointer",
    transition: "0.3s",
  },
  switchText: { marginTop: "15px", fontSize: "0.9rem", color: "#616161" },
  switchLink: { color: "#455A64", textDecoration: "none", fontWeight: "bold" },
};
