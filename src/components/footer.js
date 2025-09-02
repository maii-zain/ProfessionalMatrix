import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="text-white pt-12 pb-6"
      style={{ backgroundColor: "#B0BEC5", color: "black" }} // اللون الصريح المطلوب
    >
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & About */}
        <div>
          <h2 className="text-2xl font-bold mb-3">🚀 Saudi AI Hub</h2>
          <p className="text-sm leading-relaxed">
            Empowering Saudi Vision 2030 with 12 AI & Satellite-driven projects
            in smart cities, defense, environment, energy, and logistics.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-yellow-400">
                Home
              </a>
            </li>
            <li>
              <a href="/projects" className="hover:text-yellow-400">
                Projects
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-yellow-400">
                About Us
              </a>
            </li>
            <li>
              <a href="/blog" className="hover:text-yellow-400">
                Blog
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-yellow-400">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <span className="font-bold">Phone:</span> +966 55 123 4567
            </li>
            <li>
              <span className="font-bold">Email:</span> info@saudi-ai.com
            </li>
            <li>
              <span className="font-bold">Address:</span> Riyadh, Saudi Arabia
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-3">
            <a
              href="#"
              className="bg-white text-[#093FB4] p-2 rounded-full hover:bg-yellow-400 hover:text-white transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="bg-white text-[#093FB4] p-2 rounded-full hover:bg-yellow-400 hover:text-white transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="bg-white text-[#093FB4] p-2 rounded-full hover:bg-yellow-400 hover:text-white transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="bg-white text-[#093FB4] p-2 rounded-full hover:bg-yellow-400 hover:text-white transition"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-10 border-t border-white/30 pt-4 text-center text-sm">
        © {new Date().getFullYear()} Saudi AI Hub. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
