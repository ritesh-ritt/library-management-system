import React, { useEffect, useState } from 'react';
import axios from 'axios';

const WORKING_HOURS = [
  { day: 'Monday',    time: '08:00 – 21:00' },
  { day: 'Tuesday',   time: '08:00 – 21:00' },
  { day: 'Wednesday', time: '08:00 – 21:00' },
  { day: 'Thursday',  time: '08:00 – 22:00' },
  { day: 'Friday',    time: '08:00 – 23:00' },
  { day: 'Saturday',  time: '09:00 – 23:00' },
  { day: 'Sunday',    time: '10:00 – 20:00' },
];

const INITIAL_ITEM = { name: '', description: '', price: '', category: 'Main Course' };

export default function Dashboard() {
  const [menuItems,  setMenuItems]  = useState([]);
  const [consumers,  setConsumers]  = useState([]);
  const [newItem,    setNewItem]    = useState(INITIAL_ITEM);
  const [alert,      setAlert]      = useState(null);
  const [activeTab,  setActiveTab]  = useState('menu'); // menu | consumers | hours | addItem
  const [loading,    setLoading]    = useState(false);

  // Fetch data on mount
  useEffect(() => {
    fetchMenu();
    fetchConsumers();
  }, []);

  const fetchMenu = async () => {
    try {
      const res = await axios.get('/api/menu');
      setMenuItems(res.data.data || []);
    } catch { setMenuItems([]); }
  };

  const fetchConsumers = async () => {
    try {
      const res = await axios.get('/api/consumers');
      setConsumers(res.data.data || []);
    } catch { setConsumers([]); }
  };

  const handleItemChange = e =>
    setNewItem(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleAddItem = async e => {
    e.preventDefault();
    if (!newItem.name || !newItem.description || !newItem.price) {
      setAlert({ type: 'error', message: 'All fields are required.' });
      return;
    }
    setLoading(true);
    setAlert(null);
    try {
      await axios.post('/api/menu', { ...newItem, price: Number(newItem.price) });
      setAlert({ type: 'success', message: `"${newItem.name}" added to menu!` });
      setNewItem(INITIAL_ITEM);
      fetchMenu();
    } catch (err) {
      setAlert({ type: 'error', message: err.response?.data?.message || 'Failed to add item.' });
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { key: 'menu',      label: '🍽️ Menu Items'       },
    { key: 'addItem',   label: '➕ Add Menu Item'     },
    { key: 'hours',     label: '🕐 Working Hours'     },
    { key: 'consumers', label: '👥 Consumers'         },
  ];

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      {/* ── Stats ── */}
      <div className="dash-grid">
        <div className="stat-card">
          <div className="stat-num">{menuItems.length}</div>
          <div className="stat-label">Menu Items</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{consumers.length}</div>
          <div className="stat-label">Registered Consumers</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">7</div>
          <div className="stat-label">Days Open</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">
            {menuItems.length
              ? `₹${(menuItems.reduce((s, i) => s + i.price, 0) / menuItems.length).toFixed(0)}`
              : '–'}
          </div>
          <div className="stat-label">Avg. Item Price</div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.8rem', flexWrap: 'wrap' }}>
        {tabs.map(t => (
          <button
            key={t.key}
            className="btn btn-sm"
            style={{
              background: activeTab === t.key ? 'var(--green-mid)' : 'var(--white)',
              color:      activeTab === t.key ? 'var(--white)'     : 'var(--green-dark)',
              border:     '1.5px solid var(--green-mid)',
              borderRadius: 100,
            }}
            onClick={() => { setActiveTab(t.key); setAlert(null); }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Menu Items ── */}
      {activeTab === 'menu' && (
        <div className="dash-section">
          <h2>Menu Items ({menuItems.length})</h2>
          {menuItems.length === 0 ? (
            <p style={{ color: 'var(--text-mid)' }}>No items yet. Add one from the "Add Menu Item" tab.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>#</th><th>Name</th><th>Category</th><th>Description</th><th>Price</th>
                </tr>
              </thead>
              <tbody>
                {menuItems.map((item, i) => (
                  <tr key={item._id}>
                    <td>{i + 1}</td>
                    <td><strong>{item.name}</strong></td>
                    <td>{item.category}</td>
                    <td>{item.description}</td>
                    <td>₹{Number(item.price).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* ── Add Menu Item ── */}
      {activeTab === 'addItem' && (
        <div className="dash-section">
          <h2>Add New Menu Item</h2>
          {alert && (
            <div className={`alert alert-${alert.type}`}>
              {alert.type === 'success' ? '✅ ' : '❌ '}{alert.message}
            </div>
          )}
          <form onSubmit={handleAddItem} noValidate style={{ maxWidth: 480 }}>
            {[
              { name: 'name',        label: 'Item Name',   type: 'text',   placeholder: 'e.g. Spinach Quiche' },
              { name: 'description', label: 'Description', type: 'text',   placeholder: 'Short description…'  },
              { name: 'price',       label: 'Price (₹)',   type: 'number', placeholder: 'e.g. 149'            },
            ].map(f => (
              <div className="form-group" key={f.name}>
                <label>{f.label}</label>
                <input
                  name={f.name}
                  type={f.type}
                  placeholder={f.placeholder}
                  value={newItem[f.name]}
                  onChange={handleItemChange}
                  min={f.type === 'number' ? 0 : undefined}
                />
              </div>
            ))}
            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={newItem.category}
                onChange={handleItemChange}
                style={{ width: '100%', padding: '12px 16px', border: '1.5px solid #d5e8dc', borderRadius: 10, fontFamily: 'var(--font-body)', fontSize: '0.95rem' }}
              >
                {['Main Course','Beverage','Dessert','Appetizer','Salad'].map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="form-submit" disabled={loading}>
              {loading ? 'Adding…' : 'Add Item ➕'}
            </button>
          </form>
        </div>
      )}

      {/* ── Working Hours ── */}
      {activeTab === 'hours' && (
        <div className="dash-section">
          <h2>Working Hours</h2>
          <div className="hours-grid">
            {WORKING_HOURS.map(h => (
              <div className="hour-chip" key={h.day}>
                <div className="day">{h.day}</div>
                <div className="time">{h.time}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Consumers ── */}
      {activeTab === 'consumers' && (
        <div className="dash-section">
          <h2>Registered Consumers ({consumers.length})</h2>
          {consumers.length === 0 ? (
            <p style={{ color: 'var(--text-mid)' }}>No consumers registered yet.</p>
          ) : (
            <table>
              <thead>
                <tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Registered</th></tr>
              </thead>
              <tbody>
                {consumers.map((c, i) => (
                  <tr key={c._id}>
                    <td>{i + 1}</td>
                    <td><strong>{c.name}</strong></td>
                    <td>{c.email}</td>
                    <td>{c.phone}</td>
                    <td>{new Date(c.createdAt).toLocaleDateString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
