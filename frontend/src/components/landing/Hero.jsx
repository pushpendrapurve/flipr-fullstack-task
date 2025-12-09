import React from 'react';

const Hero = () => {
  return (
    <section style={styles.hero}>
      <div style={styles.container}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Creating Digital Excellence</h1>
          <p style={styles.heroSubtitle}>
            We build exceptional web experiences that drive business growth and engage audiences.
          </p>
          <div style={styles.heroButtons}>
            <button style={styles.primaryButton}>View Our Work</button>
            <button style={styles.secondaryButton}>Get in Touch</button>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '6rem 0',
    textAlign: 'center',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  heroContent: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: 800,
    marginBottom: '1.5rem',
    lineHeight: 1.2,
  },
  heroSubtitle: {
    fontSize: '1.3rem',
    opacity: 0.9,
    marginBottom: '3rem',
    lineHeight: 1.6,
  },
  heroButtons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  primaryButton: {
    background: 'white',
    color: '#667eea',
    border: 'none',
    padding: '1rem 2.5rem',
    fontSize: '1.1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
  },
  secondaryButton: {
    background: 'transparent',
    color: 'white',
    border: '2px solid white',
    padding: '1rem 2.5rem',
    fontSize: '1.1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
  },
};

export default Hero;