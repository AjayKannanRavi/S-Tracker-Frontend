import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  BookOpenText,
  Home,
  Users,
  FileText,
  BarChart3,
  Menu,
  User, // Added this icon for the profile
} from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // MODIFIED: Added "My Profile" directly to the list
  const navItems = [
    { path: "/", name: "Home", icon: <Home size={18} /> },
    { path: "/faculty", name: "Faculty", icon: <Users size={18} /> },
    { path: "/subject", name: "Subjects", icon: <BookOpenText size={18} /> },
    { path: "/progress", name: "Progress", icon: <BarChart3 size={18} /> },
    // { path: "/profile", name: "My Profile", icon: <User size={18} /> }, // NEW LINK
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="logo">
          <BookOpenText size={28} className="logo-icon" />
          <span className="logo-text">Syllabus Tracker</span>
        </div>

        {/* Desktop Menu */}
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${
                location.pathname === item.path ? "active" : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <div
          className="mobile-menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Menu size={28} />
        </div>

        {/* ALL THE OLD PROFILE-AREA and PROFILE-DROPDOWN CODE IS GONE.
          This is much cleaner.
        */}
      </div>
    </nav>
  );
};

export default Navbar;