import React, { useState } from 'react';
import { submitContact } from '../../services/api';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    city: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Basic validation
    if (!formData.fullName || !formData.email || !formData.mobileNumber || !formData.city) {
      setError('All fields are required');
      setLoading(false);
      return;
    }

    try {
      await submitContact(formData);
      setSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        mobileNumber: '',
        city: ''
      });
    } catch (err) {
      setError('Failed to submit form. Please try again.');
      console.error('Contact form error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.sectionTitle}>Get a Free Consultation</h2>
      
      <div style={styles.formContainer}>
        {submitted ? (
          <div style={styles.successMessage}>
            <h3 style={styles.successTitle}>Thank You!</h3>
            <p style={styles.successText}>
              Your consultation request has been submitted successfully. 
              We will contact you shortly.
            </p>
            <button 
              onClick={() => setSubmitted(false)}
              style={styles.newRequestBtn}
            >
              Make Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={styles.form}>
            {error && (
              <div style={styles.errorAlert}>
                {error}
              </div>
            )}
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                style={styles.input}
                required
              />
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                style={styles.input}
                required
              />
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Mobile Number</label>
              <input
                type="tel"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                placeholder="Enter your mobile number"
                style={styles.input}
                required
              />
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter your city"
                style={styles.input}
                required
              />
            </div>
            
            <button 
              type="submit" 
              style={styles.submitButton}
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Get Quick Quote'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '4rem auto',
    padding: '0 20px',
  },
  sectionTitle: {
    textAlign: 'center',
    fontSize: '2.5rem',
    marginBottom: '3rem',
    color: '#1e293b',
    position: 'relative',
  },
  formContainer: {
    background: 'white',
    borderRadius: '12px',
    padding: '3rem',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '0.5rem',
    fontWeight: 600,
    color: '#475569',
    fontSize: '0.95rem',
  },
  input: {
    padding: '1rem',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
  },
  inputFocus: {
    borderColor: '#3b82f6',
    boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)',
    outline: 'none',
  },
  submitButton: {
    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    color: 'white',
    border: 'none',
    padding: '1rem 2rem',
    borderRadius: '8px',
    fontSize: '1.1rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginTop: '1rem',
  },
  submitButtonDisabled: {
    opacity: 0.7,
    cursor: 'not-allowed',
  },
  errorAlert: {
    background: '#fee2e2',
    color: '#dc2626',
    padding: '1rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    border: '1px solid #fca5a5',
  },
  successMessage: {
    textAlign: 'center',
    padding: '2rem',
  },
  successTitle: {
    fontSize: '2rem',
    color: '#059669',
    marginBottom: '1rem',
  },
  successText: {
    color: '#475569',
    fontSize: '1.1rem',
    lineHeight: 1.6,
    marginBottom: '2rem',
  },
  newRequestBtn: {
    background: '#e2e8f0',
    color: '#475569',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
};

// Add focus styles dynamically
Object.assign(styles.input, {
  ':focus': styles.inputFocus
});

Object.assign(styles.submitButton, {
  ':disabled': styles.submitButtonDisabled,
  ':hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)',
  }
});

export default ContactForm;