import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const Header = () => {
const [isOpen, setIsOpen] = useState(false);
const [dropdownOpen, setDropdownOpen] = useState(false);

const linkClass =
  "block px-4 py-2 text-gray-300 hover:text-white font-medium";

const activeClass = "text-white font-semibold";

return (
  <>
    {/* HEADER */}
    <header className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h2 className="text-2xl font-bold text-blue-400">
          Financey
        </h2>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/accounts"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Accounts
          </NavLink>

          <NavLink
            to="/finances"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Finances
          </NavLink>
          <NavLink
            to="/finances"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Analytics
          </NavLink>
        </nav>

        {/* Desktop Right Section */}
        <div className="hidden md:flex items-center gap-4 relative">
          
          {/* CTA */}
          <NavLink
            to="/signup"
            className="px-5 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-md shadow-md hover:opacity-90 transition"
          >
            Get Started
          </NavLink>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 bg-gray-800 rounded-md hover:bg-gray-700 transition"
            >
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center font-bold">
                R
              </div>
              <ChevronDown size={16} />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-md shadow-lg">
                <NavLink
                  to="/login"
                  className="block px-4 py-2 text-gray-300 hover:bg-gray-800"
                >
                  Sign In
                </NavLink>

                <NavLink
                  to="/signup"
                  className="block px-4 py-2 text-gray-300 hover:bg-gray-800"
                >
                  Create Account
                </NavLink>

                <hr className="border-gray-700" />

                <button className="w-full text-left px-4 py-2 text-red-400 hover:bg-gray-800">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>
    </header>

    {/* OVERLAY */}
    {isOpen && (
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={() => setIsOpen(false)}
      />
    )}

    {/* MOBILE SIDEBAR */}
    <div
      className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white z-50 transform transition-transform duration-300 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Sidebar Header */}
      <div className="flex justify-between items-center p-4 border-b border-gray-700">
        <h2 className="text-xl font-bold text-blue-400">Financey</h2>
        <button onClick={() => setIsOpen(false)}>
          <X size={24} />
        </button>
      </div>

      {/* Links */}
      <nav className="flex flex-col p-4 space-y-2">
        <NavLink
          to="/dashboard"
          onClick={() => setIsOpen(false)}
          className={linkClass}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/accounts"
          onClick={() => setIsOpen(false)}
          className={linkClass}
        >
          Accounts
        </NavLink>

        <NavLink
          to="/finances"
          onClick={() => setIsOpen(false)}
          className={linkClass}
        >
          Finances
        </NavLink>

        <hr className="my-3 border-gray-700" />

        {/* Mobile Auth */}
        <NavLink
          to="/login"
          className="px-4 py-2 text-center text-gray-300 border border-gray-600 rounded-md"
        >
          Sign In
        </NavLink>

        <NavLink
          to="/signup"
          className="px-4 py-2 text-center bg-blue-500 rounded-md text-white"
        >
          Get Started
        </NavLink>
      </nav>
    </div>
  </>
);
};

export default Header;