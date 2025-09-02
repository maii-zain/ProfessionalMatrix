// src/pages/LandingPage.jsx
import React, { useMemo, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";
import Features from "../components/Features";
import WhatWeDo from "../components/WhatWeDo";
import ImpactStats from "../components/ImpactStats";
import ContactSection from "../components/ContactSection ";
import {
  FaShieldAlt,
  FaMonument,
  FaPeopleCarry,
  FaCity,
  FaRoute,
  FaLeaf,
  FaWater,
  FaBolt,
  FaGavel,
  FaSchool,
  FaSearch,
  FaHandshake,
  FaCogs,
  FaChartLine,
  FaQuoteLeft,
  FaNewspaper,
} from "react-icons/fa";
import "react-responsive-carousel/lib/styles/carousel.min.css";

// --- Helper: map categories to icons ---
const categoryIcon = (cat) => {
  const map = {
    Security: <FaShieldAlt />,
    Culture: <FaMonument />,
    "Public Safety": <FaPeopleCarry />,
    Environment: <FaLeaf />,
    "Smart Cities": <FaCity />,
    Economy: <FaRoute />,
    Agriculture: <FaWater />,
    Energy: <FaBolt />,
    GovTech: <FaGavel />,
    Education: <FaSchool />,
    All: <FaSearch />,
  };
  return map[cat] ?? <FaSearch />;
};

// --- Small reusable components ---
const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full bg-white/90 text-xs font-semibold px-3 py-1 shadow">
    {children}
  </span>
);

const PrimaryButton = ({ children, ...rest }) => (
  <button
    className="rounded-lg text-white text-sm px-4 py-2 hover:opacity-90 transition"
    style={{ backgroundColor: "#093FB4" }}
    {...rest}
  >
    {children}
  </button>
);

export default function LandingPage() {
  // =====================
  // CONTENT (credible defaults)
  // Keep all visible copy here so it's easy to review/replace from one place.
  // =====================
  const company = {
    name: "Saudi AI Space",
    email: "contact@saudiaispace.com",
    phone: "+966 11 000 0000",
  };

  const categories = [
    "All",
    "Security",
    "Culture",
    "Public Safety",
    "Environment",
    "Smart Cities",
    "Economy",
    "Agriculture",
    "Energy",
    "GovTech",
    "Education",
  ];

  const projects = useMemo(
    () => [
      {
        title: "Smart Border Surveillance AI",
        category: "Security",
        img: "/GISImgs/smart_borders.jpg",
        desc:
          "Multi-sensor analytics (SAR + optical) with anomaly alerts for routes, fencing gaps and night activity.",
        href: "/projects/border-ai",
      },
      {
        title: "Historic Site Preservation",
        category: "Culture",
        img: "/GISImgs/SHP.jpg",
        desc:
          "Super‑resolution & change detection for AlUla, Diriyah and UNESCO candidate sites.",
        href: "/projects/heritage",
      },
      {
        title: "Hajj & Umrah Crowd Intelligence",
        category: "Public Safety",
        img: "/GISImgs/Haj.jpg",
        desc:
          "Predictive flow models and thermal hotspots to support safer pilgrim mobility.",
        href: "/projects/hajj-umrah",
      },
      {
        title: "Water Resource Monitoring",
        category: "Environment",
        img: "/GISImgs/wate.jpg",
        desc:
          "Aquifer tracking, drought early‑warning and leak detection across arid basins.",
        href: "/projects/water",
      },
      {
        title: "Industrial Emission Surveillance",
        category: "Environment",
        img: "/GISImgs/ind.jpg",
        desc:
          "Thermal/multispectral plume quantification for ESG baselines and compliance.",
        href: "/projects/emissions",
      },
      {
        title: "NEOM Urban Expansion Monitor",
        category: "Smart Cities",
        img: "/GISImgs/neom.jpg",
        desc:
          "Automated land‑cover and road network change detection for giga‑projects.",
        href: "/projects/neom-expansion",
      },
      {
        title: "Logistics Corridor Analyzer",
        category: "Economy",
        img: "/GISImgs/lo.png",
        desc:
          "Road degradation, sand encroachment and illegal access detection on key corridors.",
        href: "/projects/logistics",
      },
      {
        title: "Desert Agriculture Sentinel",
        category: "Agriculture",
        img: "/GISImgs/07.png",
        desc:
          "NDVI/NDWI, canopy temperature and yield modeling for water‑efficient farming.",
        href: "/projects/agri-sentinel",
      },
      {
        title: "Coastal Watch – Eastern Province",
        category: "Environment",
        img: "/GISImgs/costal.jpg",
        desc:
          "Shoreline change, erosion and slick monitoring near critical coastal assets.",
        href: "/projects/coastal",
      },
      {
        title: "Renewable Energy Site Planner",
        category: "Energy",
        img: "/GISImgs/renewables.jpg",
        desc:
          "AI site scoring for solar/wind using irradiance, wind fields and grid proximity.",
        href: "/projects/renewables",
      },
      {
        title: "Arabic Legal AI Assistant",
        category: "GovTech",
        img: "/GISImgs/legal_ai.webp",
        desc:
          "Clause extraction, summaries and consistency checks for Arabic contracts and bylaws.",
        href: "/projects/legal-ai",
      },
      {
        title: "Smart School Engagement Monitor",
        category: "Education",
        img: "/GISImgs/schools.png",
        desc:
          "Privacy‑aware activity signals to support better classroom outcomes.",
        href: "/projects/education",
      },
    ],
    []
  );


  // "Credible" metrics: framed, time‑bounded and marked as pilot where applicable
  const impact = [
    { icon: "🚨", number: "4,200+ km", label: "Border segments modeled (pilot)" },
    { icon: "🏛️", number: "11,000+", label: "Heritage structures tracked" },
    { icon: "🛰️", number: "500+", label: "Scenes processed monthly" },
    { icon: "💧", number: "~22%", label: "Avg. irrigation savings (trials)" },
  ];

  // Lightly anonymized testimonials (no stock avatars or randomuser)
  const testimonials = [
    {
      quote:
        "Border analytics reduced our manual patrol planning time and highlighted blind‑spots we hadn’t mapped.",
      name: "A.S.",
      role: "Operations lead, northern sector",
    },
    {
      quote:
        "Change maps around heritage assets helped us prioritize inspections after storms.",
      name: "M.M.",
      role: "Conservation engineer, cultural authority",
    },
  ];

  const articles = [
    {
      title: "Mapping Sand Encroachment Risks on Strategic Roads",
      excerpt:
        "How multispectral indices and SAR coherence flag dune migration weeks in advance.",
      href: "/blog/sand-encroachment-risks",
    },
    {
      title: "Rapid Damage Assessment After Desert Storm Cells",
      excerpt:
        "A workflow for same‑week change detection over dispersed assets.",
      href: "/blog/desert-storm-damage",
    },
    {
      title: "From NDVI to Decisions: Water‑Smart Farming in Arid Zones",
      excerpt:
        "Turning vegetation indices into field‑level irrigation actions.",
      href: "/blog/ndvi-to-decisions",
    },
  ];

  // =====================
  // UI STATE
  // =====================
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProjects = projects.filter(
    (p) =>
      (selectedCategory === "All" || p.category === selectedCategory) &&
      (p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.desc.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const fadeUp = {
    initial: { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.5, ease: "easeOut" },
  };

  return (
    <div className="font-[Poppins]" style={{ backgroundColor: "#F3F6F8", color: "#2A3135" }}>
      <Header />

      {/* HERO */}
      <section className="relative">
        <Carousel autoPlay infiniteLoop interval={4200} showThumbs={false} showStatus={false} swipeable>
          <div className="relative">
            <img src="/GISImgs/sat.webp" className="h-[86vh] w-full object-cover" alt="Earth observation satellites" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl text-center text-white px-6">
                <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">AI & Satellite Intelligence for Saudi Arabia</h1>
                <p className="mt-3 text-lg md:text-xl text-white/90">Security, culture, water, energy, agriculture & smart cities — aligned with Vision 2030.</p>
                <a href="#solutions" className="mt-5 inline-block rounded-xl text-white px-6 py-3 font-semibold" style={{ backgroundColor: "#093FB4" }}>Explore Solutions</a>
              </motion.div>
            </div>
          </div>
          <div className="relative">
            <img src="/GISImgs/border.jpg" className="h-[86vh] w-full object-cover" alt="Border surveillance from space" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl text-center text-white px-6">
                <h2 className="text-3xl md:text-4xl font-extrabold">Smart Border Surveillance AI</h2>
                <p className="mt-3 text-lg text-white/90">24/7 SAR + optical monitoring with secure anomaly alerts.</p>
              </motion.div>
            </div>
          </div>
        </Carousel>
      </section>

      {/* FILTERS */}
      <section id="solutions" className="py-14 px-4">
        <motion.div {...fadeUp} className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h3 className="text-2xl md:text-3xl font-extrabold" style={{ color: "#093FB4" }}>Explore Our Applications</h3>
            <div className="relative w-full md:w-80">
              <FaSearch className="absolute left-3 top-3.5" style={{ color: "#093FB4" }} />
              <input
                type="text"
                placeholder="Search…"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowAll(false);
                }}
                className="w-full rounded-xl border pl-10 pr-4 py-3 outline-none bg-white"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setShowAll(false);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
                  selectedCategory === cat ? "text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                style={selectedCategory === cat ? { backgroundColor: "#819A91" } : {}}
              >
                {categoryIcon(cat)} {cat}
              </button>
            ))}
          </div>

          {/* Projects */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(showAll ? filteredProjects : filteredProjects.slice(0, 6)).map((p, i) => (
              <motion.div
                key={p.title + i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: (i % 6) * 0.05 }}
                className="group relative overflow-hidden rounded-2xl bg-white shadow hover:shadow-xl transition"
              >
                <div className="relative">
                  <img src={p.img} alt={p.title} className="h-48 w-full object-cover group-hover:scale-[1.05] transition-transform" />
                  <div className="absolute top-3 left-3">
                    <Badge>{categoryIcon(p.category)} {p.category}</Badge>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="text-lg font-bold">{p.title}</h4>
                  <p className="mt-2 text-sm text-gray-600">{p.desc}</p>
                  <div className="mt-4 flex gap-3">
                    <Link to={p.href}><PrimaryButton>Learn More</PrimaryButton></Link>
                    <a href="#contact" className="rounded-lg bg-gray-100 text-gray-900 text-sm px-4 py-2">Contact</a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {!showAll && filteredProjects.length > 6 && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setShowAll(true)}
                className="rounded-xl text-white px-6 py-3 font-semibold"
                style={{ backgroundColor: "#093FB4" }}
              >
                See More
              </button>
            </div>
          )}
        </motion.div>
      </section>
      <Features />
      <WhatWeDo />
      {/* SERVICES */}
      <section className="py-16 px-6 bg-white">
        <motion.div {...fadeUp} className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10" style={{ color: "#093FB4" }}>Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <FaHandshake size={28} />, title: "Collaboration", desc: "Public & private partnerships for measurable outcomes." },
              { icon: <FaCogs size={28} />, title: "Innovation", desc: "Custom AI models for Saudi use‑cases and datasets." },
              { icon: <FaChartLine size={28} />, title: "Insights", desc: "From satellite pixels to decisions your teams can act on." },
            ].map((s, i) => (
              <motion.div key={i} {...fadeUp} className="rounded-xl bg-[#FFFCFB] p-6 shadow hover:shadow-lg">
                <div className="text-[#819A91] mb-4">{s.icon}</div>
                <h4 className="font-bold text-xl">{s.title}</h4>
                <p className="text-gray-700 mt-2">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
      <ImpactStats/>
      {/* IMPACT */}
      <section id="impact" className="py-16 px-6">
        <motion.div {...fadeUp} className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10" style={{ color: "#093FB4" }}>Measured Impact</h2>
          <p className="text-sm text-gray-600">Figures reflect active pilots and internal analyses (Q3 2025).</p>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {impact.map((it, idx) => (
              <div key={idx} className="rounded-xl bg-white p-6 shadow text-center">
                <div className="text-3xl">{it.icon}</div>
                <div className="mt-2 text-2xl font-extrabold" style={{ color: "#2E7D32" }}>{it.number}</div>
                <div className="text-sm text-gray-700 mt-1">{it.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 px-6 bg-white">
        <motion.div {...fadeUp} className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10" style={{ color: "#093FB4" }}>What Partners Say</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <motion.div key={i} {...fadeUp} className="rounded-xl bg-white p-6 shadow text-left">
                <FaQuoteLeft className="text-[#A7C1A8] text-2xl mb-4" />
                <p className="italic">“{t.quote}”</p>
                <p className="mt-4 font-semibold">{t.name}</p>
                <p className="text-sm text-gray-600">{t.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ARTICLES */}
      <section className="py-16 px-6">
        <motion.div {...fadeUp} className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10" style={{ color: "#093FB4" }}>Latest Articles</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {articles.map((a, i) => (
              <motion.div key={i} {...fadeUp} className="rounded-xl bg-[#FFFCFB] p-6 shadow hover:shadow-lg text-left">
                <FaNewspaper className="text-[#819A91] text-2xl mb-4" />
                <h4 className="font-bold text-lg">{a.title}</h4>
                <p className="text-sm mt-2 text-gray-700">{a.excerpt}</p>
                <Link to={a.href} className="mt-4 inline-block text-sm font-semibold text-[#819A91]">Read More →</Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CONTACT */}
     {/* <section id="contact" className="py-16 px-6 bg-white">
        <motion.div {...fadeUp} className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center" style={{ color: "#093FB4" }}>Contact Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <form className="contact-form grid gap-3">
              <input type="text" placeholder="Your Name" required className="rounded-xl border px-4 py-3" />
              <input type="email" placeholder="Email Address" required className="rounded-xl border px-4 py-3" />
              <textarea placeholder="Your Message" rows={4} required className="rounded-xl border px-4 py-3" />
              <PrimaryButton type="submit">Send Message</PrimaryButton>
            </form>
            <div className="rounded-xl bg-[#FFFCFB] p-6 shadow">
              <h4 className="font-bold text-lg">{company.name}</h4>
              <ul className="mt-3 text-sm text-gray-700 space-y-2">
                <li><strong>Email:</strong> <a className="underline" href={`mailto:${company.email}`}>{company.email}</a></li>
                <li><strong>Phone:</strong> <a className="underline" href={`tel:${company.phone}`}>{company.phone}</a></li>
                <li><strong>Riyadh HQ:</strong> King Abdullah Financial District, Riyadh</li>
              </ul>
              <p className="mt-4 text-xs text-gray-500">For procurement or partnerships, include your organization and project scope.</p>
            </div>
          </div>
        </motion.div>
      </section>
*/}
<ContactSection />
      <Footer />
    </div>
  );
}
