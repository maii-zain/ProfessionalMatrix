import React from "react";
import { motion } from "framer-motion";
import { FaCheckCircle, FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Project2() {
  const fadeUp = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5 } };
  return (
    <div className="font-[Poppins] min-h-screen" style={{ backgroundColor: "#EEEFE0", color: "#333" }}>
      <section className="relative h-[60vh] flex items-center justify-center">
        <img src="/GISImgs/historic_sites.jpg" alt="Historic Sites" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-black/50"/>
        <motion.div {...fadeUp} className="relative z-10 text-center text-white">
          <h1 className="text-4xl font-extrabold mb-4">Saudi Historic Site Preservation</h1>
          <p className="text-lg text-gray-200">AI-driven heritage site protection from natural & human threats.</p>
        </motion.div>
      </section>

      <section className="py-12 px-6 max-w-6xl mx-auto">
        <motion.div {...fadeUp} className="mb-10">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "#819A91" }}>Overview</h2>
          <p>AI analysis of high-res imagery helps monitor damage, illegal activities, and environmental risks affecting cultural heritage sites.</p>
        </motion.div>
        <motion.div {...fadeUp}>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "#819A91" }}>Key Features</h2>
          <ul className="grid md:grid-cols-2 gap-6">
            {["Automatic damage detection","Erosion & weather impact monitoring","Illegal excavation alerts","3D site reconstruction"].map((f,i)=>(
              <li key={i} className="flex items-start gap-3 bg-white p-4 rounded-lg shadow">
                <FaCheckCircle className="text-[#819A91] mt-1"/> <span>{f}</span>
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div {...fadeUp} className="mt-12 text-center">
          <Link to="/"><button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-semibold" style={{ backgroundColor: "#819A91" }}><FaArrowLeft/> Back</button></Link>
        </motion.div>
      </section>
    </div>
  );
}
