import React from "react";
import { FaLeaf, FaSatellite, FaTree,FaGlobe } from "react-icons/fa";
import globeImage from "../assets/globe.png"; // ✨ صورة الجلوب

const ImpactStats = () => {
  const stats = [
    {
        icon: <FaGlobe className="text-blue-600 text-4xl" />,
        value: "500+",
        label: "Km² Land Monitored",
    },
    {
      icon: <FaTree className="text-blue-600 text-4xl" />,
      value: "1M+",
      label: "Palm Trees Protected",
    },
    {
      icon: <FaSatellite className="text-blue-600 text-4xl" />,
      value: "12",
      label: "AI Satellite Services",
    },
    {
      icon: <FaLeaf className="text-blue-600 text-4xl" />,
      value: "95%",
      label: "Sustainability Focus",
    },
  ];

  return (
    <section className="bg-gray-100 py-20">
      <div className="max-w-6xl mx-auto text-center px-6">
        {/* 👇 العنوان مع صورة الجلوب */}
        <div className="flex items-center justify-center gap-3 mb-10" data-aos="fade-up">
          <img src={globeImage} alt="Globe Icon" className="w-10 h-10" />
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Our Impact in Numbers
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-2xl p-8 flex flex-col items-center hover:scale-105 transition transform"
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              {stat.icon}
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-800 mt-4">
                {stat.value}
              </h3>
              <p className="text-gray-600 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
