// src/components/UserDashboard.js
import React, { useEffect, useMemo, useState } from "react";
import Header from "./header";
import Footer from "./footer";
import UserSidebar from "./UserSidebar";
import {
  FaBell,
  FaCloudUploadAlt,
  FaCogs,
  FaPlay,
  FaSync,
  FaShieldAlt,
  FaMapMarkedAlt,
  FaChartBar,
  FaQuestionCircle,
  FaExternalLinkAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

/**
 * UserDashboard (Responsive)
 * - Mobile drawer sidebar
 * - Fixed template-string/JSX issues
 * - Graceful fallbacks if API not reachable
 */

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8000";

export default function UserDashboard() {
  // ===== identity =====
  const storedName = localStorage.getItem("full_name") || "User";
  const role = localStorage.getItem("role") || "user";
  const access = localStorage.getItem("access");

  // ===== responsive =====
  const { width } = useWindowSize();
  const isMobile = width < 768; // < md
  const isTablet = width >= 768 && width < 1024; // md .. < lg
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // when drawer opens on mobile, lock scroll
  useEffect(() => {
    if (!isMobile) return;
    if (mobileSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileSidebarOpen, isMobile]);

  // close with ESC
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMobileSidebarOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // ===== state =====
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [profile, setProfile] = useState({ full_name: storedName, role });
  const [services, setServices] = useState([]);
  const [activity, setActivity] = useState([]);
  const [stats, setStats] = useState({
    alerts: 0,
    runs: 0,
    storageGB: 0,
    quotaPct: 0,
    lastLogin: null,
  });
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const headers = useMemo(
    () => ({
      "Content-Type": "application/json",
      ...(access ? { Authorization: `Bearer ${access}` } : {}),
    }),
    [access]
  );

  const safeFetch = async (url) => {
    try {
      const res = await fetch(url, { headers });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (_e) {
      return null;
    }
  };

  const loadAll = async () => {
    setError("");
    setRefreshing(true);

    const [me, assigned, recent, metrics] = await Promise.all([
      safeFetch(`${API_BASE}/api/users/me/`),
      safeFetch(`${API_BASE}/api/services/assigned/`),
      safeFetch(`${API_BASE}/api/activity/recent/`),
      safeFetch(`${API_BASE}/api/metrics/dashboard/`),
    ]);

    if (me?.full_name || me?.role)
      setProfile({
        full_name: me.full_name || storedName,
        role: me.role || role,
      });

    const fallbackServices = [
      {
        id: "agri-sentinel",
        title: "Desert Agriculture Sentinel",
        icon: <FaMapMarkedAlt />,
        status: "active",
        lastRun: "2025-08-21 14:05",
        tags: ["NDVI", "NDWI", "Thermal"],
        href: "/projects/agri-sentinel",
      },
      {
        id: "border-ai",
        title: "Smart Border Surveillance AI",
        icon: <FaShieldAlt />,
        status: "active",
        lastRun: "2025-08-28 09:41",
        tags: ["SAR", "Anomaly"],
        href: "/projects/border-ai",
      },
      {
        id: "coastal-watch",
        title: "Coastal Watch – Eastern Province",
        icon: <FaChartBar />,
        status: "paused",
        lastRun: "2025-08-12 18:22",
        tags: ["Shoreline", "Slick"],
        href: "/projects/coastal",
      },
    ];

    setServices(
      (assigned && Array.isArray(assigned) && assigned.length
        ? assigned
        : fallbackServices
      ).map((s, i) => ({
        id: s.id || `svc-${i}`,
        title: s.title,
        status: s.status || "active",
        lastRun: s.lastRun || s.last_run || null,
        tags: s.tags || [],
        href: s.href || "#",
        icon: s.icon || fallbackServices[i % fallbackServices.length].icon,
      }))
    );

    const fallbackActivity = [
      {
        id: 1,
        ts: "2025-08-30 10:12",
        text: "Run completed: NDVI + NDWI tiles (23 scenes)",
        kind: "run",
      },
      {
        id: 2,
        ts: "2025-08-29 16:03",
        text: "Alert acknowledged: sand encroachment near corridor KM-42",
        kind: "alert",
      },
      {
        id: 3,
        ts: "2025-08-27 09:18",
        text: "Uploaded GeoTIFF: al-ahsa_thermal_0827.tif (94 MB)",
        kind: "upload",
      },
    ];
    setActivity(Array.isArray(recent) && recent.length ? recent : fallbackActivity);

    const fbMetrics = {
      alerts: 2,
      runs: 7,
      storageGB: 12.8,
      quotaPct: 64,
      lastLogin: "2025-08-31 19:05",
    };
    setStats(metrics && (metrics.alerts || metrics.runs) ? metrics : fbMetrics);

    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!mounted) return;
      setLoading(true);
      await loadAll();
    })();
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    const q = (search || "").toLowerCase();
    return services.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.tags.join(" ").toLowerCase().includes(q)
    );
  }, [services, search]);

  const greeting = useMemo(() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  // dynamic grids per breakpoint
  const kpiCols = isMobile
    ? "repeat(1, 1fr)"
    : isTablet
    ? "repeat(2, 1fr)"
    : "repeat(4, 1fr)";

  return (
    <div style={styles.wrapper}>
      <Header />

      <div style={styles.page}>
        {/* Sidebar (desktop/tablet) */}
        {!isMobile && <UserSidebar />}

        {/* Main content */}
        <main style={{ ...styles.mainContent, margin: isMobile ? 10 : 20 }}>
          {/* Top row */}
          <div
            style={{
              ...styles.topRow,
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "stretch" : "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {/* Mobile menu button */}
              {isMobile && (
                <button
                  aria-label="Open menu"
                  onClick={() => setMobileSidebarOpen(true)}
                  style={styles.iconBtn}
                >
                  <FaBars />
                </button>
              )}
              <div>
                <h2
                  style={{ ...styles.pageTitle, fontSize: isMobile ? 20 : 24 }}
                >
                  {greeting}, {profile.full_name}
                </h2>
                <p style={styles.subtle}>Role: {profile.role || "user"}</p>
              </div>
            </div>

            <div style={{ ...styles.actionsRight, flexWrap: "wrap" }}>
              <div style={{ ...styles.searchWrap, width: isMobile ? "100%" : 260 }}>
                <input
                  aria-label="Search services"
                  placeholder="Search services, tags…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ ...styles.search, width: "100%" }}
                />
              </div>
              <button
                onClick={loadAll}
                disabled={refreshing}
                style={{
                  ...styles.iconBtn,
                  opacity: refreshing ? 0.6 : 1,
                  width: isMobile ? "100%" : 38,
                }}
                title="Refresh"
              >
                {!isMobile ? <FaSync /> : "Refresh"}
              </button>
            </div>
          </div>

          {/* KPIs */}
          <section style={{ ...styles.kpis, gridTemplateColumns: kpiCols }}>
            {loading ? (
              <SkeletonRow cols={isMobile ? 1 : isTablet ? 2 : 4} />
            ) : (
              <>
                <KpiCard
                  label="Open Alerts"
                  value={stats.alerts}
                  icon={<FaBell />}
                  accent="#E53935"
                />
                <KpiCard
                  label="Runs (7d)"
                  value={stats.runs}
                  icon={<FaPlay />}
                  accent="#1E88E5"
                />
                <KpiCard
                  label="Storage"
                  value={`${stats.storageGB} GB`}
                  icon={<FaCloudUploadAlt />}
                  accent="#6D4C41"
                />
                <QuotaCard pct={stats.quotaPct} />
              </>
            )}
          </section>

          {/* Quick Actions */}
          <section
            style={{ marginTop: 6, display: "flex", gap: 10, flexWrap: "wrap" }}
          >
            <ActionBtn
              full={isMobile}
              icon={<FaPlay />}
              text="Run New Analysis"
              onClick={() => window.location.assign("/analyze/new")}
            />
            <ActionBtn
              full={isMobile}
              icon={<FaCloudUploadAlt />}
              text="Upload GeoTIFF"
              onClick={() => window.location.assign("/uploads")}
            />
            <ActionBtn
              full={isMobile}
              icon={<FaCogs />}
              text="Pipelines"
              onClick={() => window.location.assign("/pipelines")}
            />
            {profile.role === "admin" && (
              <ActionBtn
                full={isMobile}
                icon={<FaExternalLinkAlt />}
                text="Admin Panel"
                onClick={() => window.location.assign("/admin-dashboard")}
              />
            )}
            <ActionBtn
              full={isMobile}
              icon={<FaQuestionCircle />}
              text="Help / Docs"
              onClick={() => window.location.assign("/docs")}
            />
          </section>

          {/* Assigned Services */}
          <section style={{ marginTop: 22 }}>
            <SectionHeader
              title="Assigned Services"
              subtitle="Your datasets and models provisioned for access"
            />
            {loading ? (
              <div style={styles.grid}>
                {Array.from({ length: 3 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : filtered.length ? (
              <div style={styles.grid}>
                {filtered.map((svc) => (
                  <ServiceCard key={svc.id} svc={svc} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No services found"
                text={
                  services.length
                    ? "Try a different search or tag."
                    : "You don't have assigned services yet. Request access to a project to get started."
                }
                actionText="Request Access"
                onAction={() => window.location.assign("/request-access")}
              />
            )}
          </section>

          {/* Recent Activity */}
          <section style={{ marginTop: 22 }}>
            <SectionHeader
              title="Recent Activity"
              subtitle="Latest runs, uploads, and alerts"
            />
            {loading ? (
              <div style={{ display: "grid", gap: 8 }}>
                {Array.from({ length: 3 }).map((_, i) => (
                  <SkeletonLine key={i} />
                ))}
              </div>
            ) : (
              <ul style={styles.activityList}>
                {activity.map((it) => (
                  <li
                    key={it.id}
                    style={{
                      ...styles.activityItem,
                      flexDirection: isMobile ? "column" : "row",
                    }}
                  >
                    <span style={styles.activityTime}>{it.ts}</span>
                    <span>{it.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Help & Support */}
          <section
            style={{
              marginTop: 22,
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr",
              gap: 12,
            }}
          >
            <div style={styles.helpCard}>
              <div>
                <h4 style={{ margin: 0 }}>Need help?</h4>
                <p style={styles.subtle}>
                  Check the docs, or open a ticket with the GIS Innovation Hub
                  team.
                </p>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button
                  style={{
                    ...styles.btn,
                    background: "#093FB4",
                    color: "#fff",
                    width: isMobile ? "100%" : "auto",
                  }}
                  onClick={() => window.location.assign("/docs")}
                >
                  Open Docs
                </button>
                <button
                  style={{
                    ...styles.btn,
                    background: "#ECEFF1",
                    width: isMobile ? "100%" : "auto",
                  }}
                  onClick={() => window.location.assign("/support")}
                >
                  Contact Support
                </button>
              </div>
            </div>
          </section>

          {error && <div style={styles.errorBox}>{error}</div>}
        </main>
      </div>

      {/* Mobile Drawer Sidebar */}
      {isMobile && mobileSidebarOpen && (
        <div
          style={styles.drawerBackdrop}
          onClick={() => setMobileSidebarOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            style={styles.drawer}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={styles.drawerHeader}>
              <span style={{ fontWeight: 700 }}>Menu</span>
              <button
                aria-label="Close"
                onClick={() => setMobileSidebarOpen(false)}
                style={styles.iconBtn}
              >
                <FaTimes />
              </button>
            </div>
            <div style={{ overflowY: "auto", flex: 1 }}>
              <UserSidebar />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

/* ====== Subcomponents ====== */
function KpiCard({ label, value, icon, accent = "#093FB4" }) {
  return (
    <div style={styles.kpiCard}>
      <div
        style={{
          ...styles.kpiIcon,
          background: `${accent}22`,
          color: accent,
        }}
      >
        {icon}
      </div>
      <div>
        <div style={styles.kpiValue}>{value}</div>
        <div style={styles.kpiLabel}>{label}</div>
      </div>
    </div>
  );
}

function QuotaCard({ pct = 0 }) {
  const label = "Quota Used";
  return (
    <div style={styles.kpiCard}>
      <div
        style={{ ...styles.kpiIcon, background: "#2E7D3222", color: "#2E7D32" }}
      >
        <FaChartBar />
      </div>
      <div style={{ width: "100%" }}>
        <div style={styles.kpiValue}>{pct}%</div>
        <div style={styles.kpiLabel}>{label}</div>
        <div style={styles.progressWrap} aria-label="quota">
          <div
            style={{
              ...styles.progressBar,
              width: `${Math.min(100, Math.max(0, pct))}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

function ActionBtn({ icon, text, onClick, full }) {
  return (
    <button
      onClick={onClick}
      style={{ ...styles.actionBtn, width: full ? "100%" : "auto" }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 26,
          height: 26,
          borderRadius: 8,
          background: "#F0F4F7",
          marginRight: 8,
        }}
      >
        {icon}
      </span>
      {text}
    </button>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div style={styles.sectionHeader}>
      <h3 style={{ margin: 0 }}>{title}</h3>
      {subtitle && <p style={styles.subtle}>{subtitle}</p>}
    </div>
  );
}

function ServiceCard({ svc }) {
  return (
    <div style={styles.card}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ fontSize: 20, color: "#093FB4" }}>{svc.icon}</div>
        <div>
          <div style={{ fontWeight: 700 }}>{svc.title}</div>
          <div style={{ ...styles.subtle, marginTop: 2 }}>
            Status: <b>{svc.status}</b>{" "}
            {svc.lastRun ? (
              <>
                • Last run: {svc.lastRun}
              </>
            ) : null}
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
        {svc.tags?.map((t, i) => (
          <span key={i} style={styles.tag}>
            {t}
          </span>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
        <a href={svc.href} style={{ ...styles.btn, background: "#093FB4", color: "#fff" }}>
          Open
        </a>
        <button
          style={{ ...styles.btn, background: "#ECEFF1" }}
          onClick={() => alert(`Run triggered for ${svc.title}`)}
        >
          Run
        </button>
      </div>
    </div>
  );
}

function EmptyState({ title, text, actionText, onAction }) {
  return (
    <div style={styles.empty}>
      <h4 style={{ margin: "0 0 6px" }}>{title}</h4>
      <p style={styles.subtle}>{text}</p>
      {actionText && (
        <button
          style={{ ...styles.btn, background: "#093FB4", color: "#fff", marginTop: 8 }}
          onClick={onAction}
        >
          {actionText}
        </button>
      )}
    </div>
  );
}

function SkeletonRow({ cols = 4 }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: 12,
      }}
    >
      {Array.from({ length: cols }).map((_, i) => (
        <div key={i} style={styles.skelBox} />
      ))}
    </div>
  );
}
function SkeletonCard() {
  return (
    <div style={{ ...styles.card, background: "#F8FAFB" }}>
      <div style={styles.skelLine} />
      <div style={styles.skelLine} />
      <div style={{ ...styles.skelLine, width: "60%" }} />
    </div>
  );
}
function SkeletonLine() {
  return <div style={styles.skelLine} />;
}

/* ====== Styles ====== */
const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    background: "#ECEFF1",
  },
  page: { flex: 1, display: "flex", position: "relative" },
  mainContent: {
    flex: 1,
    padding: 20,
    background: "white",
    borderRadius: 10,
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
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

  topRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  pageTitle: { margin: 0 },
  subtle: { color: "#607D8B", fontSize: 13 },
  actionsRight: { display: "flex", alignItems: "center", gap: 8 },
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
  searchWrap: { position: "relative" },
  search: {
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #E3E8EF",
    outline: "none",
  },

  kpis: { marginTop: 16, display: "grid", gap: 12 },
  kpiCard: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    background: "#FAFBFC",
    border: "1px solid #E3E8EF",
    borderRadius: 12,
    padding: 14,
  },
  kpiIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    display: "grid",
    placeItems: "center",
    fontSize: 18,
  },
  kpiValue: { fontWeight: 800, fontSize: 20 },
  kpiLabel: { color: "#607D8B", fontSize: 12 },
  progressWrap: {
    height: 8,
    background: "#E3E8EF",
    borderRadius: 10,
    marginTop: 8,
    overflow: "hidden",
  },
  progressBar: { height: 8, background: "#2E7D32", borderRadius: 10 },

  actionBtn: {
    display: "inline-flex",
    alignItems: "center",
    border: "1px solid #E3E8EF",
    background: "#fff",
    color: "#1F2937",
    borderRadius: 10,
    padding: "10px 12px",
    cursor: "pointer",
    textDecoration: "none",
  },

  sectionHeader: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat( auto-fit, minmax(240px, 1fr) )",
    gap: 12,
    marginTop: 12,
  },
  card: {
    border: "1px solid #E3E8EF",
    background: "#fff",
    borderRadius: 12,
    padding: 14,
    display: "flex",
    flexDirection: "column",
  },
  tag: {
    background: "#F0F4F7",
    color: "#38556A",
    borderRadius: 20,
    padding: "4px 10px",
    fontSize: 12,
  },

  activityList: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 },
  activityItem: {
    background: "#FAFBFC",
    border: "1px solid #E3E8EF",
    borderRadius: 8,
    padding: 10,
    display: "flex",
    gap: 10,
  },
  activityTime: { fontFamily: "monospace", color: "#78909C", fontSize: 12 },

  helpCard: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    border: "1px solid #E3E8EF",
    borderRadius: 12,
    padding: 14,
    background: "#FAFBFC",
  },
  btn: {
    border: "1px solid #E3E8EF",
    borderRadius: 10,
    padding: "10px 12px",
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
  },

  empty: {
    border: "1px dashed #B0BEC5",
    background: "#F8FAFB",
    borderRadius: 12,
    padding: 18,
    textAlign: "center",
  },

  errorBox: {
    marginTop: 16,
    background: "#ffebee",
    color: "#c62828",
    padding: 10,
    borderRadius: 8,
  },

  // skeletons
  skelBox: {
    height: 74,
    borderRadius: 12,
    background:
      "linear-gradient(90deg,#EEF2F7,#F6F9FC,#EEF2F7)",
    backgroundSize: "200% 100%",
    animation: "skel 1.4s ease-in-out infinite",
  },
  skelLine: {
    height: 14,
    borderRadius: 8,
    background:
      "linear-gradient(90deg,#EEF2F7,#F6F9FC,#EEF2F7)",
    backgroundSize: "200% 100%",
    animation: "skel 1.4s ease-in-out infinite",
  },
};

// inject skeleton keyframes once
const injectKeyframes = () => {
  const id = "skel-anim-style";
  if (typeof document === "undefined" || document.getElementById(id)) return;
  const style = document.createElement("style");
  style.id = id;
  style.innerHTML =
    "@keyframes skel { 0%{background-position:0% 50%} 100%{background-position:200% 50%} }";
  document.head.appendChild(style);
};
if (typeof document !== "undefined") injectKeyframes();

// responsive hook (SSR safe)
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
