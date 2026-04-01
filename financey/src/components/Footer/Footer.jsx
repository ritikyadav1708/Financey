import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-300 mt-10">
      
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-wrap justify-between gap-8">
        
        {/* Brand */}
        <div className="flex-1 min-w-[220px]">
          <h2 className="text-2xl font-bold text-blue-400">Financey</h2>
          <p className="mt-3 text-gray-400">
            Smart finance management with real-time insights and analytics.
          </p>
        </div>

        {/* Product */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="text-white font-semibold mb-3">Product</h3>
          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer">Dashboard</li>
            <li className="hover:text-white cursor-pointer">Accounts</li>
            <li className="hover:text-white cursor-pointer">Analytics</li>
            <li className="hover:text-white cursor-pointer">Reports</li>
          </ul>
        </div>

        {/* Company */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="text-white font-semibold mb-3">Company</h3>
          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
            <li className="hover:text-white cursor-pointer">Support</li>
          </ul>
        </div>

        {/* Social */}
        <div className="flex-1 min-w-[200px]">
          <h3 className="text-white font-semibold mb-3">Connect</h3>

          <div className="flex gap-4 mt-2 text-lg">
            <a className="p-2 bg-gray-800 rounded-full hover:bg-blue-500 transition">
              <FaFacebookF />
            </a>

            <a className="p-2 bg-gray-800 rounded-full hover:bg-blue-400 transition">
              <FaTwitter />
            </a>

            <a className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition">
              <FaLinkedinIn />
            </a>

            <a className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition">
              <FaGithub />
            </a>
          </div>

          <p className="mt-4 text-gray-400 text-sm">
            Stay connected for updates and features.
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 text-center py-4 text-gray-500 text-sm">
        © {new Date().getFullYear()} Financey. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;