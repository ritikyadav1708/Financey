import React, { useState, useRef, useEffect } from "react";
import { PiBellSimpleDuotone } from "react-icons/pi";
import { FaAngleDown } from "react-icons/fa6";
import { CiMenuFries } from "react-icons/ci";
import { NavLink } from "react-router-dom";



const Header = () => {
    
    const navItems = ["Dashboard", "Accounts", "Finances", "Analytics"];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hasNotification, setHasNotification] = useState(true);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#0f1117] border-b border-white/[0.06] shadow-[0_4px_32px_rgba(0,0,0,0.4)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">

            {/* Logo */}
            <NavLink to="/" className="flex items-center gap-2 shrink-0 group">
              <span className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 shadow-[0_0_18px_rgba(52,211,153,0.35)] transition-shadow duration-300 group-hover:shadow-[0_0_28px_rgba(52,211,153,0.55)]">
                <svg viewBox="0 0 20 20" className="w-4 h-4 fill-white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm.75 4.75V10h2.5a.75.75 0 010 1.5h-2.5v1.75a.75.75 0 01-1.5 0V11.5H6.75a.75.75 0 010-1.5h2.5V6.75a.75.75 0 011.5 0z" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Financey<span className="text-emerald-400">.</span>
              </span>
            </NavLink>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item}
                  to={`/${item.toLowerCase()}`}
                  className={({ isActive }) =>
                    `relative px-4 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                      isActive
                        ? "text-white bg-white/10"
                        : "text-zinc-400 hover:text-white hover:bg-white/[0.06]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item}
                      {isActive && (
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] rounded-full bg-emerald-400" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2">

              {/* Search */}
              <div className="hidden sm:flex items-center gap-2 bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-1.5 focus-within:border-emerald-500/50 focus-within:bg-white/[0.08] transition-all duration-200 w-44">
                <svg className="w-3.5 h-3.5 text-zinc-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent text-sm text-zinc-300 placeholder-zinc-600 outline-none w-full"
                />
                <kbd className="hidden lg:flex items-center text-[10px] text-zinc-600 font-mono">⌘K</kbd>
              </div>

              {/* Bell */}
              <button
                onClick={() => setHasNotification(false)}
                className="relative flex items-center justify-center w-9 h-9 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-all duration-200"
                aria-label="Notifications"
              >
                <PiBellSimpleDuotone className="text-xl" />
                {hasNotification && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-[#0f1117] animate-pulse" />
                )}
              </button>

              {/* Avatar / Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen((v) => !v)}
                  className="flex items-center gap-2 pl-1.5 pr-2.5 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.09] transition-all duration-200"
                >
                  <span className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-[11px] font-semibold text-white select-none">
                    JD
                  </span>
                  <FaAngleDown className={`text-zinc-500 text-xs transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-44 rounded-xl bg-[#1a1d27] border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.5)] py-1.5 z-50">
                    <div className="px-3 py-2 mb-1 border-b border-white/[0.06]">
                      <p className="text-xs font-medium text-white">John Doe</p>
                      <p className="text-[11px] text-zinc-500">john@example.com</p>
                    </div>
                    <NavLink
                      to="/login"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-1.5 text-sm text-zinc-400 hover:text-white hover:bg-white/[0.06] rounded-lg mx-1 transition-colors duration-150"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3" />
                      </svg>
                      Login
                    </NavLink>
                    <NavLink
                      to="/register"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-1.5 text-sm text-zinc-400 hover:text-white hover:bg-white/[0.06] rounded-lg mx-1 transition-colors duration-150"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M16 21v-2a4 4 0 00-8 0v2M12 11a4 4 0 100-8 4 4 0 000 8z" />
                      </svg>
                      Create Account
                    </NavLink>
                  </div>
                )}
              </div>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-all duration-200"
                aria-label="Open menu"
              >
                <CiMenuFries className="text-lg" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/[0.06] bg-[#0f1117] px-4 pb-4 pt-2 space-y-1">
            <div className="flex items-center gap-2 bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-2 mb-3">
              <svg className="w-4 h-4 text-zinc-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent text-sm text-zinc-300 placeholder-zinc-600 outline-none w-full"
              />
            </div>
            {navItems.map((item) => (
              <NavLink
                key={item}
                to={`/${item.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? "text-white bg-white/10 border-l-2 border-emerald-400 pl-[10px]"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.06]"
                  }`
                }
              >
                {item}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
};

export default Header;