import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, reset } from '../redux/authSlice';
import { Search, Popcorn, UserCircle, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const onLogout = () => {
    dispatch(logout());
    dispatch(reset());
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
          <Popcorn className="logo-icon" />
          <span>FlickFinder</span>
        </Link>
        
        {/* Mobile Hamburger Icon */}
        <div className="mobile-menu-icon" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

        {/* Navigation Links (Desktop & Mobile Slider) */}
        <div className={isMobileMenuOpen ? "navbar-menu-wrapper active" : "navbar-menu-wrapper"}>
          <ul className="navbar-menu">
            <li>
              <Link to="/" onClick={closeMobileMenu}>Home</Link>
            </li>
            <li>
              <Link to="/movies" onClick={closeMobileMenu}>Movies</Link>
            </li>
            <li>
              <Link to="/tvshows" onClick={closeMobileMenu}>TV Shows</Link>
            </li>
            <li>
              <Link to="/search" onClick={closeMobileMenu} className="search-link">
                <Search size={20} className="desktop-search-icon" />
                <span className="mobile-search-text">Search</span>
              </Link>
            </li>
          </ul>

          <div className="navbar-auth">
            {user ? (
              <div className="user-menu">
                <Link to="/dashboard" className="user-icon" onClick={closeMobileMenu}>
                  <UserCircle size={24} />
                  <span>{user.username}</span>
                </Link>
                <button className="btn-logout" onClick={onLogout}>
                  Logout
                </button>
              </div>
            ) : (
              <div className="auth-links">
                <Link to="/login" className="btn-login" onClick={closeMobileMenu}>Login</Link>
                <Link to="/register" className="btn-register" onClick={closeMobileMenu}>Register</Link>
              </div>
            )}
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
