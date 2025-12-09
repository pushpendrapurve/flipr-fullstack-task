import React, { useState, useEffect } from 'react';
import { fetchClients } from '../../services/api';

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      const response = await fetchClients();
      setClients(response.data.data || []);
    } catch (error) {
      console.error('Error loading clients:', error);
      // Temporary dummy data for testing
      setClients([
        {
          _id: '1',
          name: 'Rowhan Smith',
          designation: 'CEO, Feverbearer',
          description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
          company: 'Feverbearer'
        },
        {
          _id: '2',
          name: 'Shijpa Kayak',
          designation: 'Brand Designer',
          description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
          image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop',
          company: 'Design Studio'
        },
        {
          _id: '3',
          name: 'John Lepore',
          designation: 'CEO, Feverbearer',
          description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
          image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
          company: 'Feverbearer'
        },
        {
          _id: '4',
          name: 'Marty Freeman',
          designation: 'Manning Manager at Maxi',
          description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
          image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
          company: 'Maxi Corp'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <h2 style={styles.sectionTitle}>Happy Clients</h2>
        <p style={styles.loadingText}>Loading clients...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.sectionTitle}>Happy Clients</h2>
      
      {clients.length === 0 ? (
        <div style={styles.noData}>
          <p>No clients available. Please add clients from the admin panel.</p>
          <p style={styles.adminNote}>
            Go to: <a href="/admin" style={styles.adminLink}>http://localhost:5173/admin</a>
          </p>
        </div>
      ) : (
        <div style={styles.clientsGrid}>
          {clients.map((client) => (
            <div key={client._id} style={styles.clientCard}>
              <div style={styles.clientHeader}>
                <div style={styles.clientImageContainer}>
                  <img 
                    src={client.image} 
                    alt={client.name}
                    style={styles.clientImage}
                  />
                </div>
                <div style={styles.clientInfo}>
                  <h3 style={styles.clientName}>{client.name}</h3>
                  <p style={styles.clientDesignation}>{client.designation}</p>
                  {client.company && (
                    <p style={styles.clientCompany}>{client.company}</p>
                  )}
                </div>
              </div>
              <div style={styles.clientBody}>
                <p style={styles.clientTestimonial}>"{client.description}"</p>
              </div>
              <div style={styles.quoteIcon}>
                <span style={styles.quoteMark}>"</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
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
  loadingText: {
    textAlign: 'center',
    padding: '3rem',
    color: '#64748b',
  },
  noData: {
    textAlign: 'center',
    padding: '3rem',
    background: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  },
  adminNote: {
    marginTop: '1rem',
    color: '#475569',
  },
  adminLink: {
    color: '#3b82f6',
    textDecoration: 'none',
    fontWeight: 600,
  },
  clientsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2rem',
  },
  clientCard: {
    background: 'white',
    borderRadius: '12px',
    padding: '2rem',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    position: 'relative',
    transition: 'all 0.3s ease',
    border: '1px solid #e2e8f0',
  },
  clientHeader: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  clientImageContainer: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    overflow: 'hidden',
    marginRight: '1.5rem',
    border: '3px solid #e2e8f0',
  },
  clientImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  clientInfo: {
    flex: 1,
  },
  clientName: {
    fontSize: '1.3rem',
    fontWeight: 600,
    color: '#1e293b',
    marginBottom: '0.25rem',
  },
  clientDesignation: {
    color: '#3b82f6',
    fontWeight: 500,
    fontSize: '0.95rem',
    marginBottom: '0.25rem',
  },
  clientCompany: {
    color: '#64748b',
    fontSize: '0.9rem',
  },
  clientBody: {
    position: 'relative',
    zIndex: 1,
  },
  clientTestimonial: {
    color: '#475569',
    lineHeight: 1.7,
    fontStyle: 'italic',
    fontSize: '1rem',
  },
  quoteIcon: {
    position: 'absolute',
    bottom: '20px',
    right: '20px',
    opacity: 0.1,
  },
  quoteMark: {
    fontSize: '8rem',
    color: '#3b82f6',
    fontFamily: 'Georgia, serif',
    lineHeight: 1,
  },
};

export default Clients;