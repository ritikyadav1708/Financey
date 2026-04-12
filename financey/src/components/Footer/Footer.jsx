import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0f1117] border-t border-white/[0.06]">

      {/* Main Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-10">

          {/* Brand */}
          <div className="flex flex-col gap-4 min-w-[220px] flex-[2]">
            <a href="/" className="inline-flex items-center gap-2 w-fit">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500">
                <svg viewBox="0 0 20 20" className="w-4 h-4 fill-white">
                  <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm.75 4.75V10h2.5a.75.75 0 010 1.5h-2.5v1.75a.75.75 0 01-1.5 0V11.5H6.75a.75.75 0 010-1.5h2.5V6.75a.75.75 0 011.5 0z" />
                </svg>
              </span>
              <span className="text-lg font-bold text-white tracking-tight">
                Financey<span className="text-emerald-400">.</span>
              </span>
            </a>

            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
              Smart finance management with real-time insights, analytics, and
              intelligent budgeting — built for modern teams.
            </p>

            <div className="flex items-center gap-2">
              <a href="#" className="flex items-center justify-center w-8 h-8 rounded-lg border border-white/[0.08] bg-white/[0.04] text-zinc-500 hover:bg-blue-600/20 hover:text-blue-400 transition-all duration-200">
                <FaFacebookF />
              </a>
              <a href="#" className="flex items-center justify-center w-8 h-8 rounded-lg border border-white/[0.08] bg-white/[0.04] text-zinc-500 hover:bg-sky-500/20 hover:text-sky-400 transition-all duration-200">
                <FaTwitter />
              </a>
              <a href="#" className="flex items-center justify-center w-8 h-8 rounded-lg border border-white/[0.08] bg-white/[0.04] text-zinc-500 hover:bg-blue-700/20 hover:text-blue-500 transition-all duration-200">
                <FaLinkedinIn />
              </a>
              <a href="#" className="flex items-center justify-center w-8 h-8 rounded-lg border border-white/[0.08] bg-white/[0.04] text-zinc-500 hover:bg-white/10 hover:text-white transition-all duration-200">
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Product */}
          <div className="flex flex-col gap-3 min-w-[130px] flex-1">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Product</h3>
            <ul className="flex flex-col gap-2">
              <li><a href="/dashboard" className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-150">Dashboard</a></li>
              <li><a href="/accounts"  className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-150">Accounts</a></li>
              <li><a href="/finances"  className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-150">Finances</a></li>
              <li><a href="/analytics" className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-150">Analytics</a></li>
              <li><a href="/reports"   className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-150">Reports</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-3 min-w-[130px] flex-1">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Company</h3>
            <ul className="flex flex-col gap-2">
              <li><a href="/about"   className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-150">About</a></li>
              <li><a href="/careers" className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-150">Careers</a></li>
              <li><a href="/contact" className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-150">Contact</a></li>
              <li><a href="/support" className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-150">Support</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-3 min-w-[130px] flex-1">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Legal</h3>
            <ul className="flex flex-col gap-2">
              <li><a href="/privacy-policy"   className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-150">Privacy Policy</a></li>
              <li><a href="/terms-of-service" className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-150">Terms of Service</a></li>
              <li><a href="/cookie-policy"    className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-150">Cookie Policy</a></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Newsletter */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-zinc-500">
            Get product updates and finance tips straight to your inbox.
          </p>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-2 w-56 focus-within:border-emerald-500/50 transition-all duration-200">
              <svg className="w-3.5 h-3.5 text-zinc-600 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 6l-10 7L2 6" />
              </svg>
              <input
                type="email"
                placeholder="you@example.com"
                className="bg-transparent text-sm text-zinc-300 placeholder-zinc-600 outline-none w-full"
              />
            </div>
            <button className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-medium transition-colors duration-200">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-zinc-600">
            © {year} Financey, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="/privacy" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors duration-150">Privacy</a>
            <a href="/terms"   className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors duration-150">Terms</a>
            <a href="/cookies" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors duration-150">Cookies</a>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;