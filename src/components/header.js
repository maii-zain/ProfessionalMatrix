import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );

  const [user, setUser] = useState(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);

    const token = localStorage.getItem("access");
    const name = localStorage.getItem("full_name");
    const role = localStorage.getItem("role");
    if (token && name) {
      setUser({ name, role });
    }

    return () => window.removeEventListener("resize", handleResize);
  }, []);
const logout = () => {
  localStorage.clear();
  window.location.replace("/login"); // أو navigate("/login", { replace: true })
};
  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("full_name");
    localStorage.removeItem("role");
    setUser(null);
    navigate("/login");
  };

  return (
    <header style={styles.header}>
      <div style={styles.logo}>
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          Professional MaTrix AI CO
        </Link>
      </div>

      {!isMobile && (
        <nav style={styles.nav}>
          {/* 🟢 لو مش Admin اعرض Home */}
          {(!user || user.role !== "admin") && (
            <Link to="/" style={styles.link}>Home</Link>
          )}

          <a href="#solutions" style={styles.link}>Solutions</a>
          {user ? (
            <>
              <span style={styles.userName}>Hi, {user.name}</span>
              <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </>
          ) : (
            <Link to="/signup" style={styles.link}>Sign Up</Link>
          )}
        </nav>
      )}

      {isMobile && (
        <div
          style={styles.hamburger}
          onClick={() => setMenuOpen((s) => !s)}
          aria-label="Toggle menu"
        >
          <div style={styles.bar}></div>
          <div style={styles.bar}></div>
          <div style={styles.bar}></div>
        </div>
      )}

      {isMobile && menuOpen && (
        <div style={styles.mobileMenu}>
          {/* 🟢 برضه هنا نفس الشرط */}
          {(!user || user.role !== "admin") && (
            <Link to="/" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Home</Link>
          )}

          <a href="#solutions" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Solutions</a>
          {user ? (
            <>
              <span style={styles.mobileLink}>Hi, {user.name}</span>
              <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </>
          ) : (
            <Link to="/signup" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Sign Up</Link>
          )}
        </div>
      )}
    </header>
  );
}


const styles = {
  header: {
    position: "relative",
    top: 0,
    left: 0,
    right: 0,
    background: "#B0BEC5", // أبيض ثابت بدل transparent
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 20px",
    zIndex: 1000,
    fontFamily: "'Poppins', sans-serif"
    
  },
  logo: {
    fontSize: "1.4rem",
    fontWeight: "bold",
    color: "black"
  },
  nav: {
    display: "flex",
    gap: "20px",
    alignItems: "center"
  },
  link: {
    color: "black",
    textDecoration: "none",
    fontWeight: "500",
    fontSize: "1rem"
  },
  hamburger: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    cursor: "pointer"
  },
  bar: {
    width: "25px",
    height: "3px",
    backgroundColor: "black",
    borderRadius: "2px"
  },
  mobileMenu: {
    position: "absolute",
    top: "60px",
    left: 0,
    right: 0,
    background: "#ffffff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "15px",
    padding: "15px 0",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    zIndex: 1100
  },
  mobileLink: {
    color: "black",
    textDecoration: "none",
    fontWeight: "500",
    fontSize: "1rem"
  },
  userName: {
    color: "black",
    fontWeight: "600",
    fontSize: "1rem"
  },
  logoutBtn: {
    background: "transparent",
    border: "1px solid black",
    color: "black",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer"
  }
};
