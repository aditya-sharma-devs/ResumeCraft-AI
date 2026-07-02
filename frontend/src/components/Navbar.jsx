import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import { FileText, LogOut, LayoutDashboard, User as UserIcon, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="no-print" style={{
      position: 'relative',
      width: '100%',
      background: 'var(--glass-bg)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-color)',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      padding: '14px 32px',
      gap: '16px',
      boxSizing: 'border-box',
      justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Link to="/" onClick={() => setMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '800', fontSize: '1.25rem', letterSpacing: '-0.5px' }}>
          <div className="grad-bg" style={{ padding: '8px', borderRadius: '8px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText size={20} />
          </div>
          <span className="grad-text">ResumeCraft AI</span>
        </Link>
      </div>

      {/* Navigation Options Area (Desktop Menu, Theme Toggle, Hamburger Button) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Desktop Menu (Links only) */}
        <div className="nav-desktop-menu" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {user ? (
            <>
              <Link 
                to="/dashboard" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  fontSize: '0.95rem',
                  fontWeight: '500',
                  color: isActive('/dashboard') ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  transition: 'color 0.2s'
                }}
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                padding: '6px 12px',
                background: 'var(--bg-tertiary)',
                borderRadius: '20px',
                fontSize: '0.9rem',
                color: 'var(--text-secondary)'
              }}>
                <UserIcon size={14} />
                <span>{user.name}</span>
              </div>

              <button 
                id="logout-btn"
                onClick={handleLogout} 
                className="btn btn-secondary"
                style={{ padding: '8px 14px', fontSize: '0.9rem' }}
              >
                <LogOut size={15} />
                Logout
              </button>
            </>
          ) : (
            <>
              {location.pathname !== '/login' && (
                <Link to="/login" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                  Login
                </Link>
              )}
              {location.pathname !== '/signup' && (
                <Link to="/signup" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                  Sign Up
                </Link>
              )}
            </>
          )}
        </div>

        {/* Theme Toggle (Always visible, single instance next to logout/hamburger) */}
        <ThemeToggle />
        
        {/* Hamburger Toggle Icon (Mobile-only) */}
        <button 
          id="nav-hamburger-toggle-btn"
          className="nav-mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="nav-mobile-menu open">
          {user ? (
            <>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                padding: '10px 14px',
                background: 'var(--bg-tertiary)',
                borderRadius: '12px',
                fontSize: '0.95rem',
                color: 'var(--text-primary)',
                marginBottom: '8px'
              }}>
                <UserIcon size={16} />
                <span style={{ fontWeight: '600' }}>{user.name}</span>
              </div>

              <Link 
                to="/dashboard" 
                onClick={() => setMenuOpen(false)}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  fontSize: '1rem',
                  fontWeight: '500',
                  color: isActive('/dashboard') ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  padding: '8px 4px'
                }}
              >
                <LayoutDashboard size={18} />
                Dashboard
              </Link>

              <button 
                id="mobile-logout-btn"
                onClick={handleLogout} 
                className="btn btn-secondary"
                style={{ width: '100%', justifyContent: 'center', marginTop: '8px', borderRadius: '8px' }}
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {location.pathname !== '/login' && (
                <Link to="/login" onClick={() => setMenuOpen(false)} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', borderRadius: '8px' }}>
                  Login
                </Link>
              )}
              {location.pathname !== '/signup' && (
                <Link to="/signup" onClick={() => setMenuOpen(false)} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', borderRadius: '8px' }}>
                  Sign Up
                </Link>
              )}
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
