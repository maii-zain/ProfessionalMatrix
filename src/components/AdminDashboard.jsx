// src/components/AdminDashboard.js
import React, { useEffect, useState } from "react";
import { FaChartPie, FaUsers, FaCog, FaSatellite, FaBars, FaTimes } from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import Header from "./header";
import Footer from "./footer";
import Sidebar from "./Sidebar";

export default function AdminDashboard() {
  const projects = [
    "NEOM Urban Expansion Monitor",
    "Industrial Emission Surveillance",
    "Smart Border Surveillance AI",
    "Desert Agriculture Sentinel",
    "Hajj & Umrah Crowd Management AI",
    "Satellite-Based Water Reserve Monitoring",
    "Renewable Energy Site Planner",
    "Saudi Historic Site Preservation",
    "Logistics Corridor Analyzer",
    "Sand Dune Encroachment Tracker",
    "Red Sea Coral Reef Guardian",
    "Eastern Province Coastal Watch",
  ];

  // Dummy data
  const userGrowth = [
    { month: "Jan", users: 20 },
    { month: "Feb", users: 45 },
    { month: "Mar", users: 65 },
    { month: "Apr", users: 80 },
    { month: "May", users: 120 },
  ];

  const projectUsage = [
    { name: "NEOM", value: 400 },
    { name: "Emission", value: 300 },
    { name: "Borders", value: 250 },
    { name: "Agriculture", value: 180 },
    { name: "Others", value: 200 },
  ];

  const COLORS = ["#455A64", "#607D8B", "#90A4AE", "#78909C", "#37474F"];

  // -------- responsive & drawer state --------
  const { width } = useWindowSize();
  const isMobile = width < 768; // < md
  const [drawerOpen, setDrawerOpen] = useState(false);

  // lock body scroll when drawer open (mobile)
  useEffect(() => {
    if (!isMobile) return;
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen, isMobile]);

  // close drawer with ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div style={styles.wrapper}>
      <Header />

      <div style={styles.container}>
        {/* Sidebar (desktop/tablet only) */}
        {!isMobile && <Sidebar />}

        {/* Main Content */}
        <main style={styles.content}>
          {/* Top row with hamburger on mobile */}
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
              <h2 style={styles.title}>🚀 Admin Dashboard</h2>
              <p style={styles.subtitle}>Manage services, monitor projects, and explore analytics</p>
            </div>
          </div>

          {/* Projects */}
          <div style={styles.cardsContainer}>
            {projects.map((p, i) => (
              <div key={i} style={styles.card}>
                <FaSatellite size={24} style={{ marginBottom: 10, color: "#455A64" }} />
                <h3 style={{ fontSize: "1rem", fontWeight: "bold", margin: 0 }}>{p}</h3>
              </div>
            ))}
          </div>

          {/* Insights */}
          <section style={styles.insights}>
            <h3 style={{ margin: "0 0 15px" }}>📊 Key Insights</h3>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              <li>Active Users: 150</li>
              <li>Running Projects: 12</li>
              <li>System Uptime: 99.9%</li>
            </ul>
          </section>

          {/* Charts */}
          <div
            style={{
              ...styles.chartsGrid,
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            }}
          >
            {/* Line Chart */}
            <div style={styles.chartCard}>
              <h4 style={{ marginTop: 0 }}>User Growth</h4>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={userGrowth}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="users" stroke="#455A64" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div style={styles.chartCard}>
              <h4 style={{ marginTop: 0 }}>Project Usage</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={projectUsage}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {projectUsage.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Drawer Sidebar */}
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
    </div>
  );
}

// ---------- styles ----------
const styles = {
  wrapper: { display: "flex", flexDirection: "column", minHeight: "100vh" },
  container: { flex: 1, display: "flex", background: "#ECEFF1" },

  content: { flex: 1, padding: 20, maxWidth: 1400, margin: "0 auto" },

  headerRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },

  title: { fontSize: "1.5rem", margin: 0, color: "#37474F" },
  subtitle: { margin: "6px 0 0", color: "#616161" },

  cardsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 16,
    marginBottom: 20,
  },

  card: {
    background: "white",
    borderRadius: 10,
    padding: 18,
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  },

  insights: {
    background: "white",
    padding: 18,
    borderRadius: 10,
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    marginBottom: 20,
  },

  chartsGrid: {
    display: "grid",
    gap: 16,
  },

  chartCard: {
    background: "white",
    padding: 18,
    borderRadius: 10,
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  },

  // drawer
  iconBtn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 38,
    height: 38,
    borderRadius: 10,
    background: "#F5F7F9",
    border: "1px solid #E3E8EF",
    cursor: "pointer",
  },
  drawerBackdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.35)",
    zIndex: 50,
    display: "flex",
  },
  drawer: {
    background: "#fff",
    width: "82%",
    maxWidth: 340,
    height: "100%",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
  },
  drawerHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderBottom: "1px solid #E3E8EF",
  },
};

// ---------- responsive hook ----------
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
