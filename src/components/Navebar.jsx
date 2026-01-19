import React from "react";
import { Link, Outlet } from "react-router-dom";


const Navebar = () => {
  return (
    <>
      <header className="bg-black text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* Logo */}
          <h1 className="text-2xl font-bold tracking-wide">
            Logo
          </h1>

          {/* Navigation */}
          <nav>
            <ul className="flex gap-8 font-medium">
              <li>
                <Link to="/home" className="hover:text-blue-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-400 transition">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-blue-400 transition">
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="bg-blue-600 px-4 py-1.5 rounded-lg hover:bg-blue-700 transition"
                >
                  Login
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Page Content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        <Outlet />
      </main>

      {/* Footer (future use) */}
      {/* <Footer /> */}
    </>
  );
};

export default Navebar;
