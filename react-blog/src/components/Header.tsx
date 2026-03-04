import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'ADMIN';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 w-full z-50 mix-blend-difference text-white px-8 py-6 flex justify-between items-center">
      <div className="flex items-center space-x-12">
        <Link to="/" className="text-2xl font-serif font-bold kerning-tight">
          Chronicle.
        </Link>
        <div className="hidden md:flex space-x-8 text-xs uppercase tracking-widest font-medium">
          <Link to="/" className="hover:opacity-70 transition-opacity">Home</Link>
          <Link to="/posts" className="hover:opacity-70 transition-opacity">Posts</Link>
          <Link to="/archive" className="hover:opacity-70 transition-opacity">Archive</Link>
          <Link to="/about" className="hover:opacity-70 transition-opacity">About</Link>
        </div>
      </div>

      <div className="flex items-center space-x-6 text-xs uppercase tracking-widest">
        {!isAuthenticated && (
          <>
            <Link to="/login" className="hover:opacity-70 transition-opacity">Login</Link>
            <Link
              to="/register"
              className="bg-white text-ink px-4 py-2 rounded-lg hover:bg-[#137fec] hover:text-white transition-all"
            >
              Sign Up
            </Link>
          </>
        )}

        {isAuthenticated && isAdmin && (
          <Link
            to="/write"
            className="bg-white text-ink px-4 py-2 rounded-lg hover:bg-[#137fec] hover:text-white transition-all"
          >
            Post Article
          </Link>
        )}

        {isAuthenticated && (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 opacity-70">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
              </svg>
              <span>{user?.name}</span>
            </div>
            <button onClick={handleLogout} className="hover:opacity-70 transition-opacity">
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;