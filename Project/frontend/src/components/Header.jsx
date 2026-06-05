import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";

const Header = ({ onProfileClick }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, role, isAuthenticated } = useSelector((state) => state.auth);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold hover:text-blue-100">
          <i className="fa-solid fa-cube mr-2"></i>
          Dashboard
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-6 items-center">
          <Link to="/" className="hover:text-blue-100 transition">
            <i className="fa-solid fa-home mr-1"></i>
            Home
          </Link>

          {role === "admin" && (
            <Link to="/admin" className="hover:text-blue-100 transition">
              <i className="fa-solid fa-shield mr-1"></i>
              Admin Panel
            </Link>
          )}
        </nav>

        {/* User Section */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center space-x-2 hover:bg-blue-700 px-3 py-2 rounded-lg transition"
          >
            {user?.profileImage ? (
              <img src={`http://localhost:5000${user.profileImage}`}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover"
              />
            ) : (
              <i className="fa-solid fa-user-circle text-xl"></i>
            )}
            <span className="hidden sm:inline">{user?.name?.split(" ")[0]}</span>
            <i className="fa-solid fa-chevron-down text-sm"></i>
          </button>

          {/* Dropdown Menu */}
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg z-10">
              <div className="px-4 py-3 border-b border-gray-200">
                <p className="font-semibold">{user?.name}</p>
                <p className="text-sm text-gray-600">{user?.email}</p>
                <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-semibold capitalize">
                  {role}
                </span>
              </div>

              <button
                onClick={() => {
                  onProfileClick();
                  setMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-100 transition flex items-center"
              >
                <i className="fa-solid fa-user-pen mr-2"></i>
                Edit Profile
              </button>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 hover:text-red-700 transition flex items-center"
              >
                <i className="fa-solid fa-sign-out-alt mr-2"></i>
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-xl"
        >
          <i className="fa-solid fa-bars"></i>
        </button>
      </div>
    </header>
  );
};

export default Header;
