import { NavLink, Outlet } from "react-router-dom";
import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `relative text-gray-700 font-medium transition
     after:content-[''] after:absolute after:left-0 after:-bottom-1
     after:h-[1.5px] after:w-full after:scale-x-0 after:bg-gray-800
     after:transition after:origin-left
     hover:after:scale-x-100
     ${isActive ? "after:scale-x-100" : ""}`;

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <header className="bg-[#faf7f2] sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          {/* ===== LOGO ===== */}
          <NavLink to="/home" className="leading-none">
            <h1 className="font-serifLogo text-2xl text-gray-800 tracking-wide">
              Alternative
            </h1>
            <p className="font-serifLogo text-[11px] tracking-[0.45em] text-gray-600 text-center mt-1">
              MEDICINE
            </p>
          </NavLink>

          {/* ===== NAV LINKS ===== */}
          <nav className="hidden md:flex items-center gap-10">

            <NavLink to="/home" className={linkClass}>
              Home
            </NavLink>

            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>

            {/* ===== DROPDOWN (SMOOTH EFFECT) ===== */}
            <div
              className="relative"
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
            >
              <span className="cursor-pointer relative text-gray-700 font-medium">
                Treatments
              </span>

              {/* Dropdown */}
              <div
                className={`absolute left-0 top-8 w-56 rounded-xl bg-white shadow-xl
                transition-all duration-300 ease-out
                ${open
                  ? "opacity-100 translate-y-0 visible"
                  : "opacity-0 -translate-y-3 invisible"
                }`}
              >
                <NavLink
                  to="/treatments/ayurveda"
                  className="block px-6 py-3 text-gray-700 hover:bg-gray-100 transition"
                >
                  Ayurveda
                </NavLink>
                <NavLink
                  to="/treatments/homeopathy"
                  className="block px-6 py-3 text-gray-700 hover:bg-gray-100 transition"
                >
                  Homeopathy
                </NavLink>
                <NavLink
                  to="/treatments/naturopathy"
                  className="block px-6 py-3 text-gray-700 hover:bg-gray-100 transition"
                >
                  Naturopathy
                </NavLink>
              </div>
            </div>

            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
          </nav>

          {/* ===== CTA ===== */}
          <NavLink
            to="/sign_up"
            className="px-6 py-2 rounded-full border border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white transition font-medium"
          >
            Appointment
          </NavLink>
        </div>
      </header>

      <Outlet />
    </>
  );
};

export default Navbar;
