import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <nav style={styles.navbar}>
          <div style={styles.logo}>
            <Link to="/" style={styles.logoLink}>
              <span style={styles.logoText}>Flipr</span>
              <span style={styles.logoDot}>.</span>
            </Link>
          </div>
          
          <ul style={styles.navMenu}>
            <li><a href="#home" style={styles.navLink}>Home</a></li>
            <li><a href="#projects" style={styles.navLink}>Projects</a></li>
            <li><a href="#clients" style={styles.navLink}>Clients</a></li>
            <li><a href="#contact" style={styles.navLink}>Contact</a></li>
            <li>
              <Link to="/admin" style={styles.adminLink}>
                Admin Panel
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

const styles = {
  header: {
    background: 'white',
    boxShadow: '0 2px 15px rgba(0, 0, 0, 0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 0',
  },
  logoLink: {
    display: 'flex',
    alignItems: 'center',
    textDecoration: 'none',
  },
  logoText: {
    fontSize: '2rem',
    fontWeight: 800,
    color: '#2563eb',
    letterSpacing: '-1px',
  },
  logoDot: {
    color: '#8b5cf6',
    fontSize: '2.5rem',
    lineHeight: 1,
  },
  navMenu: {
    display: 'flex',
    listStyle: 'none',
    gap: '2.5rem',
    alignItems: 'center',
  },
  navLink: {
    textDecoration: 'none',
    color: '#475569',
    fontWeight: 600,
    fontSize: '1rem',
    transition: 'color 0.3s ease',
    position: 'relative',
    padding: '5px 0',
  },
  adminLink: {
    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    color: 'white',
    padding: '10px 22px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: 600,
    transition: 'all 0.3s ease',
  },
};

export default Header;