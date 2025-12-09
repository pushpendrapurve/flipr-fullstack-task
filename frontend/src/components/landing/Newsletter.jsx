import React, { useState } from 'react';
import { subscribeNewsletter } from '../../services/api';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!email) {
      setError('Please enter your email address');
      setLoading(false);
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    try {
      await subscribeNewsletter(email);
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      if (err.response?.status === 400) {
        setError('This email is already subscribed');
      } else {
        setError('Failed to subscribe. Please try again.');
      }
      console.error('Newsletter error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.newsletterBox}>
        <div style={styles.content}>
          <h2 style={styles.title}>Subscribe to Our Newsletter</h2>
          <p style={styles.subtitle}>
            Stay updated with our latest projects, news, and insights. 
            No spam, unsubscribe anytime.
          </p>
        </div>
        
        {subscribed ? (
          <div style={styles.successBox}>
            <div style={styles.successIcon}>✓</div>
            <h3 style={styles.successTitle}>Successfully Subscribed!</h3>
            <p style={styles.successText}>
              Thank you for subscribing to our newsletter.
            </p>
            <button 
              onClick={() => setSubscribed(false)}
              style={styles.subscribeAgainBtn}
            >
              Subscribe Another Email
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={styles.form}>
            {error && (
              <div style={styles.errorBox}>
                {error}
              </div>
            )}
            
            <div style={styles.inputGroup}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                style={styles.input}
                disabled={loading}
              />
              <button 
                type="submit" 
                style={styles.subscribeButton}
                disabled={loading}
              >
                {loading ? 'Subscribing...' : 'Subscribe'}
              </button>
            </div>
            
            <p style={styles.privacyNote}>
              We respect your privacy. Your email is safe with us.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '4rem auto',
    padding: '0 20px',
  },
  newsletterBox: {
    background: 'linear-gradient(135deg, #1e293b, #334155)',
    borderRadius: '16px',
    padding: '3rem',
    color: 'white',
    textAlign: 'center',
  },
  content: {
    marginBottom: '2rem',
  },
  title: {
    fontSize: '2.2rem',
    marginBottom: '1rem',
    fontWeight: 700,
  },
  subtitle: {
    fontSize: '1.1rem',
    opacity: 0.9,
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: 1.6,
  },
  form: {
    maxWidth: '600px',
    margin: '0 auto',
  },
  inputGroup: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '1rem',
  },
  input: {
    flex: 1,
    padding: '1rem 1.5rem',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  inputPlaceholder: {
    color: '#94a3b8',
  },
  subscribeButton: {
    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    color: 'white',
    border: 'none',
    padding: '0 2rem',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    minWidth: '120px',
  },
  subscribeButtonDisabled: {
    opacity: 0.7,
    cursor: 'not-allowed',
  },
  errorBox: {
    background: 'rgba(220, 38, 38, 0.2)',
    color: '#fca5a5',
    padding: '1rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    border: '1px solid rgba(220, 38, 38, 0.3)',
  },
  privacyNote: {
    fontSize: '0.9rem',
    opacity: 0.7,
    marginTop: '1rem',
  },
  successBox: {
    background: 'rgba(255, 255, 255, 0.1)',
    padding: '2rem',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  successIcon: {
    width: '60px',
    height: '60px',
    background: '#10b981',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    fontWeight: 'bold',
    margin: '0 auto 1rem',
  },
  successTitle: {
    fontSize: '1.5rem',
    marginBottom: '0.5rem',
  },
  successText: {
    opacity: 0.9,
    marginBottom: '1.5rem',
  },
  subscribeAgainBtn: {
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    fontSize: '0.9rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
};

// Add dynamic styles
Object.assign(styles.input, {
  '::placeholder': styles.inputPlaceholder,
  ':focus': {
    outline: 'none',
    borderColor: 'rgba(59, 130, 246, 0.5)',
    boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)',
  }
});

Object.assign(styles.subscribeButton, {
  ':disabled': styles.subscribeButtonDisabled,
  ':hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 5px 15px rgba(59, 130, 246, 0.4)',
  }
});

Object.assign(styles.subscribeAgainBtn, {
  ':hover': {
    background: 'rgba(255, 255, 255, 0.2)',
  }
});

export default Newsletter;