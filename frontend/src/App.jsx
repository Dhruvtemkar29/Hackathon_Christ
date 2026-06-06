import React, { useState, useEffect } from 'react';

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking...');
  const [dbStatus, setDbStatus] = useState('Checking...');
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);

  // Check backend and database on page load
  useEffect(() => {
    checkBackend();
    fetchItems();
  }, []);

  // Check backend connection
  const checkBackend = async () => {
    try {
      const res = await fetch('http://localhost:5000/');
      const data = await res.json();
      setBackendStatus(data.message);
      
      // Check database
      const dbRes = await fetch('http://localhost:5000/api/test-db');
      const dbData = await dbRes.json();
      setDbStatus(dbData.message || 'Connected');
    } catch (error) {
      setBackendStatus('Backend not running');
      setDbStatus('Cannot connect');
    }
  };

  // Fetch all items
  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/items');
      const data = await res.json();
      setItems(data);
    } catch (error) {
      console.error('Error fetching items:', error);
    }
    setLoading(false);
  };

  // Add new item
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) {
      alert('Please enter a title');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const newItem = await res.json();
      setItems([newItem, ...items]);
      setFormData({ title: '', description: '' });
      alert('Item added successfully!');
    } catch (error) {
      console.error('Error adding item:', error);
      alert('Failed to add item');
    }
  };

  // Delete item
  const deleteItem = async (id) => {
    if (!confirm('Delete this item?')) return;
    
    try {
      await fetch(`http://localhost:5000/api/items/${id}`, {
        method: 'DELETE',
      });
      setItems(items.filter(item => item.id !== id));
      alert('Deleted successfully');
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Failed to delete');
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>🚀 HACKATHON PROJECT</h1>
        <p style={styles.subtitle}>Ready for Problem Statement</p>
        
        {/* Status Indicators */}
        <div style={styles.statusContainer}>
          <div style={styles.statusBadge}>
            <span style={{ color: backendStatus.includes('Running') ? 'green' : 'red' }}>
              {backendStatus.includes('Running') ? '🟢' : '🔴'}
            </span>
            <span>Backend: {backendStatus}</span>
          </div>
          <div style={styles.statusBadge}>
            <span style={{ color: dbStatus.includes('connected') ? 'green' : 'red' }}>
              {dbStatus.includes('connected') ? '🟢' : '🔴'}
            </span>
            <span>Database: {dbStatus}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        {/* Left Side - Add Form */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>➕ Add New Item</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Title *"
              style={styles.input}
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
            <textarea
              placeholder="Description (optional)"
              style={styles.textarea}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows="3"
            />
            <button type="submit" style={styles.button}>
              Submit
            </button>
          </form>
        </div>

        {/* Right Side - Items List */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>📋 Items List ({items.length})</h2>
          
          {loading ? (
            <p style={styles.loading}>Loading...</p>
          ) : items.length === 0 ? (
            <p style={styles.empty}>No items yet. Add one above!</p>
          ) : (
            <div style={styles.list}>
              {items.map((item) => (
                <div key={item.id} style={styles.listItem}>
                  <div style={styles.listItemContent}>
                    <h3 style={styles.itemTitle}>{item.title}</h3>
                    {item.description && (
                      <p style={styles.itemDescription}>{item.description}</p>
                    )}
                    <p style={styles.itemId}>ID: {item.id}</p>
                  </div>
                  <button
                    onClick={() => deleteItem(item.id)}
                    style={styles.deleteButton}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <p>
          Frontend: localhost:5173 | Backend: localhost:5000 | MySQL: hackathon_christ
        </p>
      </div>
    </div>
  );
}

// Styles
const styles = {
  container: {
    minHeight: '100vh',
    minWidth: '100vw',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  header: {
    background: 'white',
    padding: '20px',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  title: {
    margin: 0,
    color: '#667eea',
    fontSize: '28px',
  },
  subtitle: {
    margin: '10px 0 0',
    color: '#666',
    fontSize: '14px',
  },
  statusContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginTop: '15px',
  },
  statusBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '5px 12px',
    background: '#f0f0f0',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500',
  },
  main: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '30px',
  },
  card: {
    background: 'white',
    borderRadius: '15px',
    padding: '25px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  },
  cardTitle: {
    margin: '0 0 20px 0',
    color: '#333',
    fontSize: '20px',
    borderBottom: '2px solid #667eea',
    paddingBottom: '10px',
  },
  input: {
    width: '100%',
    padding: '12px',
    marginBottom: '15px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  textarea: {
    width: '100%',
    padding: '12px',
    marginBottom: '15px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '14px',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    resize: 'vertical',
  },
  button: {
    width: '100%',
    padding: '12px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  list: {
    maxHeight: '500px',
    overflowY: 'auto',
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '15px',
    marginBottom: '10px',
    background: '#f9f9f9',
    borderRadius: '8px',
    border: '1px solid #eee',
  },
  listItemContent: {
    flex: 1,
  },
  itemTitle: {
    margin: '0 0 5px 0',
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#333',
  },
  itemDescription: {
    margin: '0 0 5px 0',
    fontSize: '13px',
    color: '#666',
  },
  itemId: {
    margin: 0,
    fontSize: '11px',
    color: '#999',
  },
  deleteButton: {
    background: 'none',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    padding: '5px',
    borderRadius: '5px',
    transition: 'background 0.2s',
  },
  loading: {
    textAlign: 'center',
    color: '#666',
    padding: '40px',
  },
  empty: {
    textAlign: 'center',
    color: '#999',
    padding: '40px',
  },
  footer: {
    textAlign: 'center',
    padding: '20px',
    color: 'white',
    fontSize: '12px',
    background: 'rgba(0,0,0,0.1)',
  },
};

export default App;