import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.footerContent}>
          <div style={styles.footerSection}>
            <h3 style={styles.footerLogo}>Flipr.</h3>
            <p style={styles.footerDescription}>
              Creating exceptional digital experiences and solutions for businesses worldwide.
            </p>
          </div>
          
          <div style={styles.footerSection}>
            <h4 style={styles.footerHeading}>Quick Links</h4>
            <ul style={styles.footerLinks}>
              <li><a href="#home" style={styles.footerLink}>Home</a></li>
              <li><a href="#projects" style={styles.footerLink}>Projects</a></li>
              <li><a href="#clients" style={styles.footerLink}>Clients</a></li>
              <li><a href="#contact" style={styles.footerLink}>Contact</a></li>
              <li><a href="/admin" style={styles.footerLink}>Admin</a></li>
            </ul>
          </div>
          
          <div style={styles.footerSection}>
            <h4 style={styles.footerHeading}>Contact Info</h4>
            <p style={styles.footerContact}>
              Email: info@flipr.com<br />
              Phone: +1 (555) 123-4567<br />
              Address: 123 Tech Street, City
            </p>
          </div>
        </div>
        
        <div style={styles.footerBottom}>
          <p>&copy; {new Date().getFullYear()} Flipr. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: 'linear-gradient(135deg, #1e293b, #334155)',
    color: 'white',
    padding: '60px 0 20px',
    marginTop: '80px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  footerContent: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '40px',
    marginBottom: '40px',
  },
  footerSection: {
    // Add styles if needed
  },
  footerLogo: {
    fontSize: '2rem',
    fontWeight: 800,
    color: '#60a5fa',
    marginBottom: '15px',
  },
  footerDescription: {
    color: '#cbd5e1',
    lineHeight: 1.7,
    maxWidth: '300px',
  },
  footerHeading: {
    fontSize: '1.2rem',
    fontWeight: 600,
    marginBottom: '20px',
    color: '#f8fafc',
  },
  footerLinks: {
    listStyle: 'none',
  },
  footerLink: {
    color: '#cbd5e1',
    textDecoration: 'none',
    display: 'block',
    marginBottom: '10px',
    transition: 'color 0.3s ease',
  },
  footerContact: {
    color: '#cbd5e1',
    lineHeight: 1.8,
  },
  footerBottom: {
    borderTop: '1px solid #475569',
    paddingTop: '20px',
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: '0.9rem',
  },
};

export default Footer;