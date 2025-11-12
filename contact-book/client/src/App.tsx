import { useState, useEffect } from 'react';
import { authApi, setToken, orgsApi, contactsApi } from './api';

interface Org {
  _id: string;
  name: string;
}

interface Contact {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  orgId: string;
}

  // Login Details (make sure these match your backend demo user settings)
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Contact management state
  const [orgs, setOrgs] = useState<Org[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedOrgId, setSelectedOrgId] = useState<string | undefined>();
  const [showContactForm, setShowContactForm] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [newOrgName, setNewOrgName] = useState('');
  
  // Contact form state
  const [contactForm, setContactForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    orgId: ''
  });
  
  // Search and sort state
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name'); // 'name' or 'date'
  const [refreshLoading, setRefreshLoading] = useState(false);
  const [fullScreenLoading, setFullScreenLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await authApi.login(email, password);
      setToken(data.token);
      setLoggedIn(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      setLoading(true);
      setError('');
      await authApi.register(email, password);
      const { data } = await authApi.login(email, password);
      setToken(data.token);
      setLoggedIn(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setToken(undefined);
    setLoggedIn(false);
  };

  // Load data when logged in
  useEffect(() => {
    if (loggedIn) {
      loadOrgs();
      loadContacts();
    }
  }, [loggedIn]);

  const loadOrgs = async () => {
    try {
      const { data } = await orgsApi.list();
      setOrgs(data);
    } catch (err) {
      console.error('Failed to load orgs:', err);
    }
  };

  const loadContacts = async () => {
    try {
      // Always load all contacts, then filter on frontend
      const { data } = await contactsApi.list();
      setContacts(data);
    } catch (err) {
      console.error('Failed to load contacts:', err);
    }
  };

  const handleRefresh = async () => {
    try {
      setRefreshLoading(true);
      setFullScreenLoading(true);
      
      // Load data and ensure minimum 1 second loading time
      await Promise.all([
        Promise.all([loadOrgs(), loadContacts()]),
        new Promise(resolve => setTimeout(resolve, 1000)) // Minimum 1 second
      ]);
      
    } catch (err) {
      console.error('Failed to refresh data:', err);
    } finally {
      setRefreshLoading(false);
      setFullScreenLoading(false);
    }
  };

  const createOrg = async () => {
    if (!newOrgName.trim()) return;
    try {
      await orgsApi.create(newOrgName);
      setNewOrgName('');
      loadOrgs();
    } catch (err) {
      console.error('Failed to create org:', err);
    }
  };

  const deleteOrg = async (id: string) => {
    if (!confirm('Delete this organization?')) return;
    try {
      await orgsApi.remove(id);
      if (selectedOrgId === id) setSelectedOrgId(undefined);
      loadOrgs();
      loadContacts();
    } catch (err) {
      console.error('Failed to delete org:', err);
    }
  };

  const saveContact = async () => {
    // Validate required fields
    if (!contactForm.firstName.trim() || !contactForm.lastName.trim() || !contactForm.email.trim()) {
      alert('Please fill in all required fields (First Name, Last Name, Email)');
      return;
    }
    
    if (!contactForm.orgId) {
      alert('Please select an organization');
      return;
    }
    
    try {
      if (editingContact) {
        await contactsApi.update(editingContact._id, contactForm);
      } else {
        await contactsApi.create(contactForm);
      }
      setShowContactForm(false);
      setEditingContact(null);
      resetContactForm();
      // Refresh the contacts list
      await loadContacts();
    } catch (err) {
      console.error('Failed to save contact:', err);
      alert('Failed to save contact. Please try again.');
    }
  };

  const deleteContact = async (id: string) => {
    if (!confirm('Delete this contact?')) return;
    try {
      await contactsApi.remove(id);
      loadContacts();
    } catch (err) {
      console.error('Failed to delete contact:', err);
    }
  };

  const editContact = (contact: Contact) => {
    setEditingContact(contact);
    setContactForm({
      firstName: contact.firstName,
      lastName: contact.lastName,
      email: contact.email,
      phone: contact.phone || '',
      orgId: contact.orgId
    });
    setShowContactForm(true);
  };

  const resetContactForm = () => {
    setContactForm({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      orgId: selectedOrgId || (orgs[0]?._id || '')
    });
  };

  // Update form orgId when selectedOrgId changes
  useEffect(() => {
    if (showContactForm && !editingContact) {
      setContactForm(prev => ({
        ...prev,
        orgId: selectedOrgId || (orgs[0]?._id || '')
      }));
    }
  }, [selectedOrgId, showContactForm, editingContact, orgs]);

  const openNewContactForm = () => {
    setEditingContact(null);
    resetContactForm();
    setShowContactForm(true);
  };

  // Filter contacts by selected org
  let filteredContacts = selectedOrgId 
    ? contacts.filter(c => c.orgId === selectedOrgId)
    : contacts;

  // Apply search filter
  if (searchTerm) {
    filteredContacts = filteredContacts.filter(contact => 
      contact.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // Apply sorting
  filteredContacts = [...filteredContacts].sort((a, b) => {
    if (sortBy === 'name') {
      const nameA = `${a.firstName} ${a.lastName}`.toLowerCase();
      const nameB = `${b.firstName} ${b.lastName}`.toLowerCase();
      return nameA.localeCompare(nameB);
    } else {
      // Sort by date added (assuming _id contains timestamp or use createdAt if available)
      return b._id.localeCompare(a._id); // Newest first
    }
  });

  // Remove this useEffect since we now load all contacts and filter on frontend

  if (!loggedIn) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '8px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          width: '100%',
          maxWidth: '400px'
        }}>
          <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>Contact Book</h1>
          
          {error && (
            <div style={{ 
              backgroundColor: '#fee', 
              color: '#c33', 
              padding: '0.75rem', 
              borderRadius: '4px', 
              marginBottom: '1rem' 
            }}>
              {error}
            </div>
          )}
          
          <div style={{ marginBottom: '1rem' }}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '1rem'
              }}
            />
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '1rem'
              }}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={handleLogin}
              disabled={loading}
              style={{
                flex: 1,
                padding: '0.75rem',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '1rem',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.6 : 1
              }}
            >
              {loading ? 'Please wait...' : 'Login'}
            </button>
            <button
              onClick={handleRegister}
              disabled={loading}
              style={{
                flex: 1,
                padding: '0.75rem',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '1rem',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.6 : 1
              }}
            >
              {loading ? 'Please wait...' : 'Sign Up'}
            </button>
          </div>
          
          <p style={{ textAlign: 'center', marginTop: '1rem', color: '#666', fontSize: '0.9rem' }}>
            Demo: demo@example.com / password<br/>
            Or create a new account with any email/password
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', fontFamily: 'Arial, sans-serif' }}>
      <header style={{
        backgroundColor: '#007bff',
        color: 'white',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{ margin: 0 }}>Contact Book</h1>
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: 'transparent',
            color: 'white',
            border: '1px solid white',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </header>
      
      <main style={{ padding: '2rem', display: 'flex', gap: '2rem' }}>
        {/* Organizations Panel */}
        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          width: '300px',
          height: 'fit-content'
        }}>
          <h2 style={{ marginTop: 0 }}>Organizations</h2>
          
          <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              placeholder="New organization"
              value={newOrgName}
              onChange={(e) => setNewOrgName(e.target.value)}
              style={{
                flex: 1,
                padding: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
            <button
              onClick={createOrg}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Add
            </button>
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <button
              onClick={() => setSelectedOrgId(undefined)}
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: selectedOrgId === undefined ? '#e3f2fd' : 'white',
                border: '1px solid #ddd',
                borderRadius: '4px',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              All Organizations
            </button>
          </div>
          
          {orgs.map(org => (
            <div key={org._id} style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '0.5rem',
              padding: '0.75rem',
              backgroundColor: selectedOrgId === org._id ? '#e3f2fd' : 'white',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}>
              <button
                onClick={() => setSelectedOrgId(org._id)}
                style={{
                  flex: 1,
                  background: 'none',
                  border: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                {org.name}
              </button>
              <button
                onClick={() => deleteOrg(org._id)}
                style={{
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '0.25rem 0.5rem',
                  cursor: 'pointer',
                  fontSize: '0.8rem'
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
        
        {/* Contacts Panel */}
        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          flex: 1
        }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ margin: 0 }}>Contacts {selectedOrgId ? '(filtered)' : '(all)'} ({filteredContacts.length})</h2>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={handleRefresh}
                  disabled={refreshLoading}
                  style={{
                    padding: '0.75rem 1rem',
                    backgroundColor: refreshLoading ? '#6c757d' : '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: refreshLoading ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {refreshLoading && (
                    <div style={{
                      width: '16px',
                      height: '16px',
                      border: '2px solid #ffffff',
                      borderTop: '2px solid transparent',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }} />
                  )}
                  {refreshLoading ? 'Loading...' : 'Refresh'}
                </button>
                <button
                  onClick={openNewContactForm}
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Add Contact
                </button>
              </div>
            </div>
            
            {/* Search and Sort Controls */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  flex: 1,
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: '0.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}
              >
                <option value="name">Sort by Name (A-Z)</option>
                <option value="date">Sort by Date Added (Newest)</option>
              </select>
            </div>
          </div>
          
          {/* Contacts Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa' }}>
                  <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>First Name</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Last Name</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Organization</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Phone</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Email</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredContacts.map(contact => (
                  <tr key={contact._id}>
                    <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{contact.firstName}</td>
                    <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{contact.lastName}</td>
                    <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>
                      {orgs.find(org => org._id === contact.orgId)?.name || 'Unknown'}
                    </td>
                    <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{contact.phone || '-'}</td>
                    <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {contact.email}
                        <button
                          onClick={() => window.location.href = `mailto:${contact.email}`}
                          style={{
                            backgroundColor: '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            padding: '0.25rem 0.5rem',
                            cursor: 'pointer',
                            fontSize: '0.8rem'
                          }}
                          title="Send email"
                        >
                          📧
                        </button>
                      </div>
                    </td>
                    <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          onClick={() => editContact(contact)}
                          style={{
                            backgroundColor: '#ffc107',
                            color: 'black',
                            border: 'none',
                            borderRadius: '4px',
                            padding: '0.25rem 0.5rem',
                            cursor: 'pointer',
                            fontSize: '0.8rem'
                          }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteContact(contact._id)}
                          style={{
                            backgroundColor: '#dc3545',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            padding: '0.25rem 0.5rem',
                            cursor: 'pointer',
                            fontSize: '0.8rem'
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredContacts.length === 0 && (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                No contacts found. Click "Add Contact" to create one.
              </div>
            )}
          </div>
        </div>
      </main>
      
      {/* Contact Form Modal */}
      {showContactForm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '8px',
            width: '100%',
            maxWidth: '500px',
            maxHeight: '90vh',
            overflow: 'auto'
          }}>
            <h3 style={{ marginTop: 0 }}>{editingContact ? 'Edit Contact' : 'New Contact'}</h3>
            
            <div style={{ marginBottom: '1rem' }}>
              <input
                type="text"
                placeholder="First Name"
                value={contactForm.firstName}
                onChange={(e) => setContactForm({...contactForm, firstName: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  marginBottom: '0.5rem'
                }}
              />
              <input
                type="text"
                placeholder="Last Name"
                value={contactForm.lastName}
                onChange={(e) => setContactForm({...contactForm, lastName: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  marginBottom: '0.5rem'
                }}
              />
              <input
                type="email"
                placeholder="Email"
                value={contactForm.email}
                onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  marginBottom: '0.5rem'
                }}
              />
              <input
                type="tel"
                placeholder="Phone (optional)"
                value={contactForm.phone}
                onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  marginBottom: '0.5rem'
                }}
              />
              <select
                value={contactForm.orgId}
                onChange={(e) => setContactForm({...contactForm, orgId: e.target.value})}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  backgroundColor: contactForm.orgId ? '#f8f9fa' : 'white'
                }}
              >
                <option value="">Select Organization *</option>
                {orgs.map(org => (
                  <option key={org._id} value={org._id}>
                    {org.name} {selectedOrgId === org._id ? '(Current)' : ''}
                  </option>
                ))}
              </select>
              {selectedOrgId && (
                <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.25rem' }}>
                  Adding to: {orgs.find(o => o._id === selectedOrgId)?.name || 'Selected Organization'}
                </div>
              )}
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowContactForm(false)}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                onClick={saveContact}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Full Screen Loading Overlay */}
      {fullScreenLoading && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          color: 'white'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '4px solid rgba(255, 255, 255, 0.3)',
            borderTop: '4px solid white',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            marginBottom: '1rem'
          }} />
          <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Refreshing Data...</h3>
          <p style={{ margin: '0.5rem 0 0 0', opacity: 0.8 }}>Please wait</p>
        </div>
      )}
    </div>
  );
}
