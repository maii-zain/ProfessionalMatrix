// src/pages/projects/Project3.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";

export default function Project3() {
  return (
    <div className="min-h-screen bg-[#EEEFE0] font-[Poppins]">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <img
          src="/GISImgs/desert_agriculture.jpg"
          alt="Desert Agriculture Sentinel"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-6 max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">Desert Agriculture Sentinel</h1>
          <p className="text-lg text-gray-200">
            Monitoring crop health and soil conditions in Saudi Arabia's deserts.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-4" style={{ color: "#819A91" }}>
          Overview
        </h2>
        <p>
          This solution leverages multi-spectral satellite data to assess crop health, soil
          moisture, and detect early signs of desertification, ensuring sustainable farming in arid
          regions.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-6" style={{ color: "#819A91" }}>
          Key Features
        </h2>
        <ul className="grid md:grid-cols-2 gap-4">
          {[
            "Soil moisture & fertility mapping",
            "Crop growth and yield prediction",
            "Desertification risk detection",
            "Integration with IoT irrigation systems",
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
