import React, { useState, useEffect } from 'react';
import { fetchProjects } from '../../services/api';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await fetchProjects();
      setProjects(response.data.data || []);
    } catch (error) {
      console.error('Error loading projects:', error);
      // Temporary dummy data for testing
      setProjects([
        {
          _id: '1',
          name: 'Website Redesign',
          description: 'Modern website redesign with responsive design and improved UX.',
          image: 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=400&h=300&fit=crop',
          category: 'Web Design'
        },
        {
          _id: '2',
          name: 'E-commerce Platform',
          description: 'Full-featured online shopping platform with payment integration.',
          image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
          category: 'Development'
        },
        {
          _id: '3',
          name: 'Mobile App',
          description: 'Cross-platform mobile application for iOS and Android.',
          image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop',
          category: 'Mobile'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <h2 style={styles.sectionTitle}>Our Projects</h2>
        <p style={styles.loadingText}>Loading projects...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.sectionTitle}>Our Projects</h2>
      
      {projects.length === 0 ? (
        <div style={styles.noData}>
          <p>No projects available. Please add projects from the admin panel.</p>
          <p style={styles.adminNote}>
            Go to: <a href="/admin" style={styles.adminLink}>http://localhost:5173/admin</a>
          </p>
        </div>
      ) : (
        <div style={styles.projectsGrid}>
          {projects.map((project) => (
            <div key={project._id} style={styles.projectCard}>
              <div style={styles.projectImageContainer}>
                <img 
                  src={project.image} 
                  alt={project.name}
                  style={styles.projectImage}
                />
              </div>
              <div style={styles.projectInfo}>
                <h3 style={styles.projectTitle}>{project.name}</h3>
                <p style={styles.projectDescription}>{project.description}</p>
                <button style={styles.readMoreBtn}>READ MORE</button>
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
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '2rem',
  },
  projectCard: {
    background: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    transition: 'all 0.3s ease',
  },
  projectImageContainer: {
    height: '200px',
    overflow: 'hidden',
  },
  projectImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s ease',
  },
  projectInfo: {
    padding: '1.5rem',
  },
  projectTitle: {
    fontSize: '1.5rem',
    marginBottom: '0.75rem',
    color: '#1e293b',
  },
  projectDescription: {
    color: '#64748b',
    lineHeight: 1.6,
    marginBottom: '1.5rem',
  },
  readMoreBtn: {
    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
    transition: 'all 0.3s ease',
  },
};

export default Projects;