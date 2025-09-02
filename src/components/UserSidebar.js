// src/components/UserSidebar.js
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function UserSidebar() {
  const [showPayModal, setShowPayModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const openPayModal = (e) => {
    e.preventDefault();
    setShowPayModal(true);
  };

  const goToCheckout = () => {
    setShowPayModal(false);
    navigate("/checkout");
  };

  return (
    <aside style={styles.sidebar}>
      <h2 style={styles.sidebarTitle}>User Menu</h2>
      <ul style={styles.menu}>
        <li style={styles.menuItem}>
          <Link to="/user-dashboard" style={styles.link}>
            🚀 Dashboard
          </Link>
        </li>

        <li style={styles.menuItem}>📊 My Projects</li>

        {/* بزر Run Analysis يفتح مودال الدفع */}
        <li style={styles.menuItem}>
          <a href="/analyze" onClick={openPayModal} style={styles.link}>
            🔬 Run Analysis
          </a>
        </li>

        <li style={styles.menuItem}>⚙️ Settings</li>
      </ul>

      {/* Modal */}
      {showPayModal && (
        <div style={styles.modalBackdrop} onClick={() => setShowPayModal(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: 0, fontSize: "1.1rem" }}>Pay to Analyze?</h3>
            <p style={{ color: "#555", marginTop: 8 }}>
              You’ll be redirected to a secure payment page. After a successful payment,
              you’ll return to the analysis page to upload your images.
            </p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 14 }}>
              <button onClick={() => setShowPayModal(false)} style={styles.btnGhost}>
                Cancel
              </button>
              <button onClick={goToCheckout} style={styles.btnPrimary}>
                Proceed to Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

const styles = {
  sidebar: { width: "220px", background: "#455A64", color: "white", padding: "20px" },
  sidebarTitle: { fontSize: "1.2rem", fontWeight: "bold", marginBottom: "15px" },
  menu: { listStyle: "none", padding: 0, margin: 0 },
  menuItem: { margin: "12px 0", cursor: "pointer" },
  link: { textDecoration: "none", color: "inherit" },

  modalBackdrop: {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100,
  },
  modal: {
    width: "95%", maxWidth: 420, background: "#fff", borderRadius: 12, padding: 16,
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  btnGhost: {
    background: "#41658aff", border: "1px solid #E3E8EF", borderRadius: 8, padding: "8px 14px", cursor: "pointer",
  },
  btnPrimary: {
    background: "#093FB4", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", cursor: "pointer",
  },
};
