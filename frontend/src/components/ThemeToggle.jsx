import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark'; // Default to dark mode for modern aesthetics
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <button
      id="theme-toggle-btn"
      onClick={toggleTheme}
      className="btn btn-secondary btn-icon theme-toggle no-print"
      title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
      aria-label="Toggle dark mode"
      style={{
        background: 'var(--bg-tertiary)',
        border: '1px solid var(--border-color)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '8px',
        borderRadius: '50%',
        color: 'var(--text-primary)',
        transition: 'all 0.3s ease'
      }}
    >
      {theme === 'light' ? (
        <Moon size={18} className="grad-text" style={{ stroke: 'var(--accent-primary)' }} />
      ) : (
        <Sun size={18} style={{ color: '#fbbf24' }} />
      )}
    </button>
  );
};

export default ThemeToggle;
