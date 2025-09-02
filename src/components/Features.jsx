import React from "react";
import satelliteImage from "../assets/goes.jpg"; 
import globeIcon from "../assets/globe.png"; 
import aiIcon from "../assets/ai.jpg"; 

const Features = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-y-12 gap-x-16">
        
        {/* Left Image */}
        <div 
          className="w-full lg:w-1/2 relative flex justify-center"
          data-aos="fade-right"
        >
          <img
            src={satelliteImage}
            alt="Satellite AI"
            className="rounded-2xl shadow-2xl max-w-[95%] border-4 border-white"
          />
        </div>

        {/* Right Content */}
        <div 
          className="w-full lg:w-1/2 text-center md:text-left"
          data-aos="fade-left"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 leading-snug">
            AI-Powered Satellite Intelligence <br /> 
            Shaping Saudi Arabia’s Future 🚀
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed text-lg">
            Our platform uses advanced satellite imagery and AI to provide 
            powerful insights for <span className="font-semibold text-blue-700">urban planning</span>, 
            <span className="font-semibold text-blue-700"> agriculture</span>, 
            <span className="font-semibold text-blue-700"> border security</span>, and 
            <span className="font-semibold text-blue-700"> environmental protection</span>.
            With 12 specialized applications, we help governments and businesses 
            make smarter, faster, and more sustainable decisions.
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div 
              className="flex items-start gap-3 bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"
              data-aos="zoom-in"
            >
              <img src={aiIcon} alt="AI" className="w-10 h-10" />
              <div>
                <h4 className="font-bold text-gray-800">Smarter Decisions</h4>
                <p className="text-sm text-gray-600">AI insights for cities, agriculture, and infrastructure.</p>
              </div>
            </div>

            <div 
              className="flex items-start gap-3 bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <img src={globeIcon} alt="Globe" className="w-10 h-10" />
              <div>
                <h4 className="font-bold text-gray-800">Real-Time Monitoring</h4>
                <p className="text-sm text-gray-600">Track changes in land, water, and environment instantly.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;
