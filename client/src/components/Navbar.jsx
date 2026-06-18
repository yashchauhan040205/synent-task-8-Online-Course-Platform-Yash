import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpenCheck, LogOut, Shield, User, Grid, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    `px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
      isActive(path)
        ? 'text-indigo-600 bg-indigo-50 border border-indigo-100/50'
        : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
    }`;

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-slate-900 tracking-tight">
              <div className="bg-indigo-600 p-1.5 rounded-lg flex items-center justify-center shadow-md shadow-indigo-600/10">
                <BookOpenCheck className="h-5 w-5 text-white" />
              </div>
              <span>Learn<span className="text-indigo-600">Hub</span></span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-3">
            <Link to="/" className={linkClass('/')}>Home</Link>
            <Link to="/courses" className={linkClass('/courses')}>All Courses</Link>

            {user ? (
              <>
                <Link to="/dashboard" className={linkClass('/dashboard')}>
                  <span className="flex items-center gap-1.5">
                    <Grid className="h-4 w-4" /> Dashboard
                  </span>
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className={linkClass('/admin')}>
                    <span className="flex items-center gap-1.5 text-amber-600">
                      <Shield className="h-4 w-4" /> Admin
                    </span>
                  </Link>
                )}
                <Link to="/profile" className={linkClass('/profile')}>
                  <span className="flex items-center gap-1.5">
                    <User className="h-4 w-4" /> Profile
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all duration-150"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-3 pl-2 border-l border-slate-200">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/10 transition-all duration-150"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-500 hover:text-slate-950 inline-flex items-center justify-center p-2 rounded-lg focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-2 pt-2 pb-3 space-y-1 shadow-inner">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-50"
          >
            Home
          </Link>
          <Link
            to="/courses"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-50"
          >
            All Courses
          </Link>

          {user ? (
            <>
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-50"
              >
                Dashboard
              </Link>
              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-semibold text-amber-600 hover:bg-slate-55"
                >
                  Admin Panel
                </Link>
              )}
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-50"
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left flex items-center gap-1.5 px-3 py-2 rounded-lg text-base font-semibold text-rose-600 hover:bg-rose-50"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </>
          ) : (
            <div className="pt-4 pb-2 border-t border-slate-200 mt-2 space-y-2 px-3">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block text-center w-full py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-50"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="block text-center w-full py-2 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
