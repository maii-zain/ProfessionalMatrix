// src/components/ManageUsers.js
import React, { useEffect, useState } from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import Sidebar from "../components/Sidebar";
import { FaBars, FaTimes } from "react-icons/fa";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // ===== responsive + drawer (same style as AdminDashboard) =====
  const { width } = useWindowSize();
  const isMobile = width < 768; // < md
  const [drawerOpen, setDrawerOpen] = useState(false);

  // lock body scroll when drawer open (mobile)
  useEffect(() => {
    if (!isMobile) return;
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen, isMobile]);

  // close drawer with ESC
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setDrawerOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // ===== modal =====
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("access");
      const res = await fetch("http://localhost:8000/api/users/", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        console.error("Fetch error:", errData);
        setUsers([]);
        return;
      }

      const data = await res.json();
      if (Array.isArray(data)) {
        setUsers(data);
      } else if (data.results) {
        setUsers(data.results);
      } else {
        setUsers([]);
      }
    } catch (err) {
      console.error("Failed to fetch users:", err);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDeleteClick = (user) => { setSelectedUser(user); setShowModal(true); };
  const confirmDelete = async () => {
    if (!selectedUser) return;
    const token = localStorage.getItem("access");
    await fetch(`http://localhost:8000/api/users/${selectedUser.id}/`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setUsers(users.filter((u) => u.id !== selectedUser.id));
    setShowModal(false);
    setSelectedUser(null);
  };

  const toggleRole = async (user) => {
    const token = localStorage.getItem("access");
    const newRole = user.role === "admin" ? "user" : "admin";
    await fetch(`http://localhost:8000/api/users/${user.id}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ role: newRole }),
    });
    fetchUsers();
  };

  if (loading) return <p style={{ padding: 20 }}>Loading users...</p>;

  return (
    <div style={styles.wrapper}>
      <Header />

      <div style={styles.container}>
        {/* Sidebar (desktop/tablet) */}
        {!isMobile && <Sidebar />}

        {/* Main content */}
        <main style={styles.content}>
          {/* Top row with hamburger on mobile */}
          <div style={styles.headerRow}>
            {isMobile && (
              <button aria-label="Open menu" onClick={() => setDrawerOpen(true)} style={styles.iconBtn}>
                <FaBars />
              </button>
            )}
            <div>
              <h2 style={styles.title}>👥 Manage Users</h2>
              <p style={styles.subtitle}>Create, promote/demote roles, and deactivate accounts</p>
            </div>
          </div>

          <div style={styles.card}>
            {!isMobile ? (
              // ===== TABLE (desktop) =====
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Email</th>
                      <th>Full Name</th>
                      <th>Role</th>
                      <th>Active</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td>{u.id}</td>
                        <td>{u.email}</td>
                        <td>{u.full_name}</td>
                        <td>{u.role}</td>
                        <td>{u.is_active ? "✅" : "❌"}</td>
                        <td>
                          <button style={styles.btn} onClick={() => toggleRole(u)}>Toggle Role</button>
                          <button style={styles.deleteBtn} onClick={() => handleDeleteClick(u)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              // ===== CARDS (mobile) =====
              <div style={styles.cards}>
                {users.map((u) => (
                  <div key={u.id} style={styles.userCard}>
                    <p><strong>ID:</strong> {u.id}</p>
                    <p><strong>Email:</strong> {u.email}</p>
                    <p><strong>Name:</strong> {u.full_name}</p>
                    <p><strong>Role:</strong> {u.role}</p>
                    <p><strong>Active:</strong> {u.is_active ? "✅" : "❌"}</p>
                    <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <button style={styles.btn} onClick={() => toggleRole(u)}>Toggle Role</button>
                      <button style={styles.deleteBtn} onClick={() => handleDeleteClick(u)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Mobile Drawer Sidebar (same as AdminDashboard) */}
      {isMobile && drawerOpen && (
        <div style={styles.drawerBackdrop} onClick={() => setDrawerOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label="Navigation menu" style={styles.drawer} onClick={(e) => e.stopPropagation()}>
            <div style={styles.drawerHeader}>
              <span style={{ fontWeight: 700 }}>Admin Panel</span>
              <button aria-label="Close" onClick={() => setDrawerOpen(false)} style={styles.iconBtn}>
                <FaTimes />
              </button>
            </div>
            <div style={{ overflowY: "auto", flex: 1 }}>
              <Sidebar />
            </div>
          </div>
        </div>
      )}

      <Footer />

      {/* ===== Modal ===== */}
      {showModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>Are you sure?</h3>
            <p>Do you really want to delete <strong>{selectedUser?.full_name}</strong>?</p>
            <div style={styles.modalActions}>
              <button style={styles.cancelBtn} onClick={() => setShowModal(false)}>Cancel</button>
              <button style={styles.confirmBtn} onClick={confirmDelete}>Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ===== styles (aligned with AdminDashboard) =====
const styles = {
  wrapper: { display: "flex", flexDirection: "column", minHeight: "100vh" },
  container: { flex: 1, display: "flex", background: "#ECEFF1" },
  content: { flex: 1, padding: 20, maxWidth: 1400, margin: "0 auto" },

  headerRow: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16 },
  title: { fontSize: "1.5rem", margin: 0, color: "#37474F" },
  subtitle: { margin: "6px 0 0", color: "#616161" },

  card: { background: "#fff", borderRadius: 10, boxShadow: "0 4px 10px rgba(0,0,0,0.08)", padding: 18 },

  tableWrapper: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse" },
  btn: { marginRight: 10, padding: "6px 12px", cursor: "pointer", borderRadius: 5, border: "1px solid #0288D1", background: "#0288D1", color: "white", fontWeight: 500 },
  deleteBtn: { background: "#D32F2F", color: "white", padding: "6px 12px", borderRadius: 5, border: "none", cursor: "pointer", fontWeight: 500 },

  cards: { display: "flex", flexDirection: "column", gap: 15 },
  userCard: { border: "1px solid #ddd", borderRadius: 10, padding: 15, background: "#fafafa", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" },

  // drawer
  iconBtn: { display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 38, height: 38, borderRadius: 10, background: "#F5F7F9", border: "1px solid #E3E8EF", cursor: "pointer" },
  drawerBackdrop: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 50, display: "flex" },
  drawer: { background: "#fff", width: "82%", maxWidth: 340, height: "100%", boxShadow: "0 10px 30px rgba(0,0,0,0.2)", display: "flex", flexDirection: "column" },
  drawerHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: 12, borderBottom: "1px solid #E3E8EF" },

  // modal
  modalOverlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000 },
  modal: { background: "#fff", padding: "20px 30px", borderRadius: 10, width: 400, maxWidth: "90%", boxShadow: "0 4px 15px rgba(0,0,0,0.2)", textAlign: "center" },
  modalActions: { marginTop: 20, display: "flex", justifyContent: "space-around" },
  cancelBtn: { background: "#9E9E9E", border: "none", color: "white", padding: "8px 15px", borderRadius: 6, cursor: "pointer", fontWeight: 500 },
  confirmBtn: { background: "#D32F2F", border: "none", color: "white", padding: "8px 15px", borderRadius: 6, cursor: "pointer", fontWeight: 600 },
};

// ===== responsive hook (same as AdminDashboard) =====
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
