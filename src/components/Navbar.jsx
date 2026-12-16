import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { MdClose, MdMenu } from "react-icons/md";
import Mobilemenu from "./Mobilemenu";
import Logo from "./Logo";
import { navLinks } from "../constants";

const styles = {
  button:
    "rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wide transition-all duration-200",
};

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const location = useLocation();

  const handleToggle = () => {
    setToggle((prev) => !prev);
  };

  const closeMenu = () => {
    setToggle(false);
  };

  useEffect(() => {
    setToggle(false);
  }, [location.pathname]);

  useEffect(() => {
    document.title = "CoinXtra";
  }, []);

  useEffect(() => {
    if (!toggle) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [toggle]);

  return (
    <>
      <header className="fixed left-0 top-0 z-50 h-[70px] w-full border-b border-slate-100 bg-white/95 px-4 shadow-sm backdrop-blur-md sm:px-6">
        <nav className="mx-auto flex h-full w-full max-w-7xl items-center justify-between">
          {/* Logo */}
          <div className="shrink-0">
            <Logo />
          </div>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.id}
                to={link.path || link.to || "/"}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? "text-yellow-600"
                      : "text-slate-500 hover:text-yellow-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop authentication actions */}
          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/login"
              className={`${styles.button} border border-slate-200 text-slate-600 hover:border-yellow-500 hover:text-yellow-600`}
            >
              Sign in
            </Link>

            <Link
              to="/register"
              className={`${styles.button} bg-yellow-500 text-white shadow-sm shadow-yellow-500/20 hover:bg-yellow-600`}
            >
              Create account
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={handleToggle}
            aria-label={
              toggle ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={toggle}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-2xl text-slate-700 transition hover:bg-yellow-50 hover:text-yellow-600 md:hidden"
          >
            {toggle ? <MdClose /> : <MdMenu />}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      {toggle && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm md:hidden"
          onClick={closeMenu}
        >
          <div
            className="absolute right-0 top-[70px] h-[calc(100%-70px)] w-[85%] max-w-sm animate-[slideIn_0.25s_ease-out] overflow-y-auto bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Mobilemenu toggle={toggle} styles={styles} close={closeMenu} />
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
