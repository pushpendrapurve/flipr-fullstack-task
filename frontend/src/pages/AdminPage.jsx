import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('projects');
  
  // States for forms
  const [projectForm, setProjectForm] = useState({
    name: '',
    description: '',
    image: '',
    category: ''
  });
  
  const [clientForm, setClientForm] = useState({
    name: '',
    designation: '',
    description: '',
    image: '',
    company: ''
  });
  
  // States for data
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [subscribers, setSubscribers] = useState([]);

  // Fetch all data
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [projRes, cliRes, conRes, subRes] = await Promise.all([
        axios.get('http://localhost:5000/api/projects'),
        axios.get('http://localhost:5000/api/clients'),
        axios.get('http://localhost:5000/api/contact'),
        axios.get('http://localhost:5000/api/subscribe')
      ]);
      
      setProjects(projRes.data.data || []);
      setClients(cliRes.data.data || []);
      setContacts(conRes.data.data || []);
      setSubscribers(subRes.data.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  // Project handlers
  const handleProjectChange = (e) => {
    setProjectForm({ ...projectForm, [e.target.name]: e.target.value });
  };

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/projects', projectForm);
      alert('Project added successfully!');
      setProjectForm({ name: '', description: '', image: '', category: '' });
      fetchData();
    } catch (error) {
      alert('Error adding project');
    }
  };

  // Client handlers
  const handleClientChange = (e) => {
    setClientForm({ ...clientForm, [e.target.name]: e.target.value });
  };

  const handleClientSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/clients', clientForm);
      alert('Client added successfully!');
      setClientForm({ name: '', designation: '', description: '', image: '', company: '' });
      fetchData();
    } catch (error) {
      alert('Error adding client');
    }
  };

  return (
    <div className="App">
      <header className="header">
        <div className="logo">Flipr Admin</div>
        <nav className="nav">
          <a href="/">← Back to Home</a>
        </nav>
      </header>

      <div style={{ display: 'flex', marginTop: '20px' }}>
        {/* Sidebar */}
        <div style={{ width: '250px', background: '#f1f5f9', padding: '20px', borderRadius: '10px', marginRight: '20px' }}>
          <h3 style={{ marginBottom: '20px', color: '#475569' }}>Admin Panel</h3>
          <button 
            style={{ width: '100%', marginBottom: '10px', background: activeTab === 'projects' ? '#1d4ed8' : '#3b82f6' }}
            onClick={() => setActiveTab('projects')}
          >
            Manage Projects
          </button>
          <button 
            style={{ width: '100%', marginBottom: '10px', background: activeTab === 'clients' ? '#1d4ed8' : '#3b82f6' }}
            onClick={() => setActiveTab('clients')}
          >
            Manage Clients
          </button>
          <button 
            style={{ width: '100%', marginBottom: '10px', background: activeTab === 'contacts' ? '#1d4ed8' : '#3b82f6' }}
            onClick={() => setActiveTab('contacts')}
          >
            View Contacts
          </button>
          <button 
            style={{ width: '100%', background: activeTab === 'subscribers' ? '#1d4ed8' : '#3b82f6' }}
            onClick={() => setActiveTab('subscribers')}
          >
            View Subscribers
          </button>
        </div>

        {/* Main Content */}
        <div style={{ flex: 1 }}>
          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="section">
              <h2>Manage Projects</h2>
              
              {/* Add Project Form */}
              <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', marginBottom: '30px' }}>
                <h3>Add New Project</h3>
                <form onSubmit={handleProjectSubmit}>
                  <input 
                    type="text" 
                    name="name" 
                    placeholder="Project Name" 
                    value={projectForm.name}
                    onChange={handleProjectChange}
                    required
                  />
                  <textarea 
                    name="description" 
                    placeholder="Project Description" 
                    rows="3"
                    value={projectForm.description}
                    onChange={handleProjectChange}
                    required
                  />
                  <input 
                    type="text" 
                    name="image" 
                    placeholder="Image URL" 
                    value={projectForm.image}
                    onChange={handleProjectChange}
                    required
                  />
                  <input 
                    type="text" 
                    name="category" 
                    placeholder="Category (e.g., Web Design)" 
                    value={projectForm.category}
                    onChange={handleProjectChange}
                  />
                  <button type="submit">Add Project</button>
                </form>
              </div>

              {/* Projects List */}
              <h3>Existing Projects ({projects.length})</h3>
              {projects.length === 0 ? (
                <p>No projects added yet.</p>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginTop: '20px' }}>
                  {projects.map(project => (
                    <div key={project._id} style={{ border: '1px solid #e2e8f0', padding: '15px', borderRadius: '8px' }}>
                      <h4>{project.name}</h4>
                      <p style={{ color: '#64748b', fontSize: '14px' }}>{project.description}</p>
                      {project.image && (
                        <img src={project.image} alt={project.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '5px', marginTop: '10px' }} />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Clients Tab */}
          {activeTab === 'clients' && (
            <div className="section">
              <h2>Manage Clients</h2>
              
              {/* Add Client Form */}
              <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', marginBottom: '30px' }}>
                <h3>Add New Client</h3>
                <form onSubmit={handleClientSubmit}>
                  <input 
                    type="text" 
                    name="name" 
                    placeholder="Client Name" 
                    value={clientForm.name}
                    onChange={handleClientChange}
                    required
                  />
                  <input 
                    type="text" 
                    name="designation" 
                    placeholder="Designation (e.g., CEO)" 
                    value={clientForm.designation}
                    onChange={handleClientChange}
                    required
                  />
                  <textarea 
                    name="description" 
                    placeholder="Client Testimonial" 
                    rows="3"
                    value={clientForm.description}
                    onChange={handleClientChange}
                    required
                  />
                  <input 
                    type="text" 
                    name="image" 
                    placeholder="Image URL" 
                    value={clientForm.image}
                    onChange={handleClientChange}
                    required
                  />
                  <input 
                    type="text" 
                    name="company" 
                    placeholder="Company" 
                    value={clientForm.company}
                    onChange={handleClientChange}
                  />
                  <button type="submit">Add Client</button>
                </form>
              </div>

              {/* Clients List */}
              <h3>Existing Clients ({clients.length})</h3>
              {clients.length === 0 ? (
                <p>No clients added yet.</p>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginTop: '20px' }}>
                  {clients.map(client => (
                    <div key={client._id} style={{ border: '1px solid #e2e8f0', padding: '15px', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                        {client.image && (
                          <img src={client.image} alt={client.name} style={{ width: '50px', height: '50px', borderRadius: '50%', marginRight: '15px' }} />
                        )}
                        <div>
                          <h4>{client.name}</h4>
                          <p style={{ color: '#3b82f6', fontSize: '14px' }}>{client.designation}</p>
                        </div>
                      </div>
                      <p style={{ color: '#64748b', fontSize: '14px' }}>{client.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Contacts Tab */}
          {activeTab === 'contacts' && (
            <div className="section">
              <h2>Contact Form Submissions ({contacts.length})</h2>
              {contacts.length === 0 ? (
                <p>No contact submissions yet.</p>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ background: '#f1f5f9' }}>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Phone</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>City</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {contacts.map(contact => (
                        <tr key={contact._id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                          <td style={{ padding: '12px' }}>{contact.fullName}</td>
                          <td style={{ padding: '12px' }}>{contact.email}</td>
                          <td style={{ padding: '12px' }}>{contact.mobileNumber}</td>
                          <td style={{ padding: '12px' }}>{contact.city}</td>
                          <td style={{ padding: '12px', color: '#64748b', fontSize: '14px' }}>
                            {new Date(contact.submittedAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Subscribers Tab */}
          {activeTab === 'subscribers' && (
            <div className="section">
              <h2>Newsletter Subscribers ({subscribers.length})</h2>
              {subscribers.length === 0 ? (
                <p>No subscribers yet.</p>
              ) : (
                <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
                    {subscribers.map(subscriber => (
                      <div key={subscriber._id} style={{ 
                        background: 'white', 
                        padding: '15px', 
                        borderRadius: '8px',
                        border: '1px solid #e2e8f0'
                      }}>
                        <p style={{ fontWeight: '500' }}>{subscriber.email}</p>
                        <p style={{ color: '#94a3b8', fontSize: '12px', marginTop: '5px' }}>
                          Subscribed: {new Date(subscriber.subscribedAt).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;