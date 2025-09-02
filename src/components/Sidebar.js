// src/components/Sidebar.js
import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar({ isOpen, toggleSidebar, isMobile }) {
  return (
    <>
      {/* زرار التوجل في الموبايل */}
      {isMobile && (
        <button style={styles.toggleBtn} onClick={toggleSidebar}>
          {isOpen ? "✖" : "☰"}
        </button>
      )}

      <aside
        style={{
          ...styles.sidebar,
          ...(isMobile
            ? {
                position: "fixed",
                top: 0,
                left: isOpen ? 0 : "-250px",
                height: "100%",
                transition: "left 0.3s ease",
                zIndex: 2000,
              }
            : {}),
        }}
      >
        <h3 style={styles.logo}>Admin Panel</h3>
        <nav style={styles.nav}>
          <Link to="/admin-dashboard" style={styles.link} onClick={toggleSidebar}>
            📊 Dashboard
          </Link>
          <Link to="/admin/users" style={styles.link} onClick={toggleSidebar}>
            👥 Manage Users
          </Link>
          <Link to="/settings" style={styles.link} onClick={toggleSidebar}>
            ⚙️ Settings
          </Link>
        </nav>
      </aside>
    </>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    minHeight: "100vh",
    background: "#263238",
    color: "white",
    padding: "20px",
    boxShadow: "2px 0 5px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
  },
  logo: {
    fontSize: "1.2rem",
    fontWeight: "bold",
    marginBottom: "30px",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  link: {
    color: "black",
    textDecoration: "none",
    fontSize: "1rem",
    padding: "8px 12px",
    borderRadius: "6px",
    transition: "0.3s",
  },
  toggleBtn: {
    position: "fixed",
    top: "20px",
    left: "10px",
    fontSize: "1.8rem",
    background: "#263238",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    zIndex: 2100,
    padding: "5px 10px",
  },
};
