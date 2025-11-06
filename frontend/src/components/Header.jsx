import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { clearCurrentFile } from '../features/files/fileSlice';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const onLogout = () => {
    dispatch(logout());
    dispatch(clearCurrentFile());
    localStorage.removeItem('user');
    navigate('/'); // 👈 Redirect to Landing Page
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo / Brand */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors"
        >
          Excel Analytics
        </Link>

        {/* Hamburger for mobile */}
        <button
          onClick={toggleMenu}
          className="sm:hidden text-gray-700 hover:text-blue-600"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Desktop Menu */}
        <div className="hidden sm:flex items-center space-x-6">
          {isAuthenticated ? (
            user.isAdmin ? (
              // --- Admin View ---
              <>
                <span className="text-gray-700 font-semibold hidden md:block">
                  Welcome, {user?.name} (Admin)
                </span>
                <Link
                  to="/admin"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 font-semibold text-sm transition-colors"
                >
                  Admin Panel
                </Link>
                {/* About moved before Logout */}
                <Link
                  to="/about"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  About
                </Link>
                <button
                  onClick={onLogout}
                  className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors font-semibold text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              // --- Regular User View ---
              <>
                <span className="text-gray-700 font-semibold hidden md:block">
                  Welcome, {user?.name}
                </span>
                <Link
                  to="/dashboard"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Dashboard
                </Link>
                {/* About moved before Logout */}
                <Link
                  to="/about"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  About
                </Link>
                <button
                  onClick={onLogout}
                  className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors font-semibold text-sm"
                >
                  Logout
                </button>
              </>
            )
          ) : (
            // --- Guest View ---
            <>
              <Link
                to="/login"
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-semibold text-sm"
              >
                Register
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                About
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="sm:hidden bg-white shadow-md border-t border-gray-100">
          <div className="flex flex-col items-center space-y-4 py-4">
            {isAuthenticated ? (
              user.isAdmin ? (
                <>
                  <Link
                    to="/admin"
                    onClick={toggleMenu}
                    className="text-gray-700 hover:text-blue-600 font-medium"
                  >
                    Admin Panel
                  </Link>
                  {/* About moved before Logout */}
                  <Link
                    to="/about"
                    onClick={toggleMenu}
                    className="text-gray-700 hover:text-blue-600 font-medium"
                  >
                    About
                  </Link>
                  <button
                    onClick={() => {
                      toggleMenu();
                      onLogout();
                    }}
                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 font-semibold text-sm"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/dashboard"
                    onClick={toggleMenu}
                    className="text-gray-700 hover:text-blue-600 font-medium"
                  >
                    Dashboard
                  </Link>
                  {/* About moved before Logout */}
                  <Link
                    to="/about"
                    onClick={toggleMenu}
                    className="text-gray-700 hover:text-blue-600 font-medium"
                  >
                    About
                  </Link>
                  <button
                    onClick={() => {
                      toggleMenu();
                      onLogout();
                    }}
                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 font-semibold text-sm"
                  >
                    Logout
                  </button>
                </>
              )
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={toggleMenu}
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={toggleMenu}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-semibold text-sm"
                >
                  Register
                </Link>
                <Link
                  to="/about"
                  onClick={toggleMenu}
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  About
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
