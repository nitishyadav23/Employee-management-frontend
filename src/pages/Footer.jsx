// src/components/Footer.jsx

import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react'; // You can switch to react-icons if preferred

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-gray-400 pt-12 pb-6 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Employee<span className="text-blue-500">Manager</span></h2>
          <p className="text-sm">
            Manage employees, track attendance, and streamline HR tasks all in one place.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Navigation</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition">Home</a></li>
            <li><a href="#" className="hover:text-white transition">Dashboard</a></li>
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: <a href="mailto:support@empmgr.com" className="hover:text-white">support@empmgr.com</a></li>
            <li>Phone: <a href="tel:+911234567890" className="hover:text-white">+91 12345 67890</a></li>
            <li>Address: Bengaluru, India</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-400 transition"><Facebook size={20} /></a>
            <a href="#" className="hover:text-pink-400 transition"><Instagram size={20} /></a>
            <a href="#" className="hover:text-blue-300 transition"><Twitter size={20} /></a>
            <a href="#" className="hover:text-blue-500 transition"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Employee Manager. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
