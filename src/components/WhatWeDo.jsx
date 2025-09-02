import React from "react";
import selectIcon from "../assets/select-image.jpg";   // أيقونة اختيار
import uploadIcon from "../assets/upload.png";   // أيقونة رفع
import analyzeIcon from "../assets/analyse.png"; // أيقونة تحليل
import resultIcon from "../assets/result.png";   // أيقونة نتيجة

const WhatWeDo = () => {
  const steps = [
    {
      title: "Step 1",
      subtitle: "Choose Service",
      text: "Select the AI-powered satellite service that matches your need (e.g., agriculture, urban planning, environment, etc.).",
      icon: selectIcon,
    },
    {
      title: "Step 2",
      subtitle: "Upload Images",
      text: "Upload your RGB or thermal satellite images safely to our platform for processing.",
      icon: uploadIcon,
    },
    {
      title: "Step 3",
      subtitle: "Run Analysis",
      text: "Our AI engine will analyze your data in real-time using advanced satellite intelligence models.",
      icon: analyzeIcon,
    },
    {
      title: "Step 4",
      subtitle: "View Results",
      text: "Get clear, actionable insights and visualizations that support better decision-making.",
      icon: resultIcon,
    },
  ];

  return (
    <section className="relative bg-[#E9F1EE] py-20 px-4 md:px-10 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <p className="text-blue-600 font-bold mb-2">How It Works</p>
        <h2 className="text-3xl md:text-4xl font-bold leading-snug">
          Get YOUR results in just 4 simple steps
        </h2>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
          {steps.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-8 flex flex-col items-center text-center hover:shadow-lg transition"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <img src={item.icon} alt={item.title} className="w-16 mb-4" />
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-blue-600 font-medium text-sm mb-2">
                {item.subtitle}
              </p>
              <p className="text-sm text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
