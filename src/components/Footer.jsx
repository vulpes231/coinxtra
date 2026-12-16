import React from "react";
import { FaInstagram, FaTelegram, FaTwitter } from "react-icons/fa6";
import { logo } from "../assets";
import { getAccessToken } from "../utils/utils";

const Footer = () => {
  const accessToken = getAccessToken();

  if (accessToken) return null;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-950 text-slate-400 font-[Poppins] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="CoinXtra logo"
                className="w-9 h-9 object-contain"
              />
              <h3 className="text-xl font-bold tracking-wider uppercase text-white">
                Coin<span className="text-yellow-400">Xtra</span>
              </h3>
            </div>

            <p className="text-xs text-slate-500 text-center md:text-left max-w-xs">
              Your gateway to smarter digital asset management.
            </p>
          </div>

          {/* Social links */}
          <div className="flex flex-col items-center gap-3">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-slate-500">
              Connect with us
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-900 border border-slate-800 text-slate-400 hover:text-yellow-400 hover:border-yellow-400/40 hover:bg-yellow-400/10 transition-all"
              >
                <FaTelegram size={18} />
              </a>

              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-900 border border-slate-800 text-slate-400 hover:text-yellow-400 hover:border-yellow-400/40 hover:bg-yellow-400/10 transition-all"
              >
                <FaTwitter size={18} />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-900 border border-slate-800 text-slate-400 hover:text-yellow-400 hover:border-yellow-400/40 hover:bg-yellow-400/10 transition-all"
              >
                <FaInstagram size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500 text-center">
            © {currentYear} CoinXtra. All rights reserved.
          </p>

          <p className="text-xs text-slate-600">
            Built for the future of digital finance.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
