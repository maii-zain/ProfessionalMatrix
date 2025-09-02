import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import satelliteBg from "../assets/goes.jpg"; // صورة القمر الصناعي

const ContactSection = () => {
  return (
    <section className="w-full bg-gradient-to-r from-gray-100 to-gray-200 py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 shadow-2xl rounded-3xl overflow-hidden">
        
        {/* Left - Contact Form */}
        <div className="bg-white p-10 md:p-14 flex flex-col justify-center">
          <p className="text-blue-600 font-medium mb-3 text-base tracking-wide">
            Have Questions?
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-800 leading-snug">
            Get in Touch with Us
          </h2>
          <form className="space-y-5">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-xl px-5 py-3 text-base focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-gray-300 rounded-xl px-5 py-3 text-base focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="w-full border border-gray-300 rounded-xl px-5 py-3 text-base focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
            />
            <textarea
              placeholder="Tell us about your project..."
              rows="4"
              className="w-full border border-gray-300 rounded-xl px-5 py-3 text-base focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl text-base hover:bg-blue-700 transition shadow-md"
            >
              ✉ Send Message
            </button>
          </form>
        </div>

        {/* Right - Contact Info with Background Image */}
        <div
          className="relative flex flex-col justify-center p-10 md:p-14 text-white"
          style={{
            backgroundImage: `url(${satelliteBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay - Gradient أفضل من لون ثابت */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/70 to-blue-900/80"></div>

          {/* Content */}
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Contact Information</h2>
            <p className="mb-8 text-base text-gray-100 leading-relaxed max-w-md">
              Reach out to us for collaborations, AI services, or support.  
              Our team is here to assist you with cutting-edge satellite intelligence.
            </p>

            <div className="space-y-6 text-base">
              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-yellow-300 text-xl" />
                <div>
                  <p className="font-semibold">Hotline</p>
                  <p>+966 123 456 789</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-yellow-300 text-xl" />
                <div>
                  <p className="font-semibold">Our Location</p>
                  <p>King Fahd Road, Al Olaya District, Riyadh, Saudi Arabia</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-yellow-300 text-xl" />
                <div>
                  <p className="font-semibold">Official Email</p>
                  <p>info@satellite-ai.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* شكل زخرفي خفيف */}
          <div className="absolute bottom-0 right-0 w-44 h-44 bg-yellow-400 opacity-20 rounded-tl-full blur-md"></div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
