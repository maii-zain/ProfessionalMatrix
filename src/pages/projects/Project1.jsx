// src/pages/projects/Project1.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";

export default function Project1() {
  return (
    <div className="min-h-screen bg-[#EEEFE0] font-[Poppins]">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <img
          src="/GISImgs/smart_borders.jpg"
          alt="Smart Border Surveillance"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-6 max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">Smart Border Surveillance AI</h1>
          <p className="text-lg text-gray-200">
            AI + SAR/optical satellites to detect illegal crossings and smuggling.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-4" style={{ color: "#819A91" }}>
          Overview
        </h2>
        <p>
          This solution monitors Saudi borders with AI-powered anomaly detection, combining SAR
          and optical satellites for 24/7 security.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-6" style={{ color: "#819A91" }}>
          Key Features
        </h2>
        <ul className="grid md:grid-cols-2 gap-4">
          {[
            "SAR-based vehicle & human detection",
            "Real-time anomaly alerts",
            "Hotspot heatmaps",
            "Integration with IoT & drones",
          ].map((f, i) => (
            <li key={i} className="flex items-center gap-2 bg-white p-4 rounded-lg shadow">
              <FaCheckCircle className="text-[#819A91]" /> {f}
            </li>
          ))}
        </ul>

        {/* Back Button */}
        <div className="mt-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-semibold"
            style={{ backgroundColor: "#819A91" }}
          >
            <FaArrowLeft /> Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}
