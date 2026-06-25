import React, { useState } from 'react';
import axios from 'axios';

const initialState = { name: '', email: '', phone: '' };

export default function ConsumerForm() {
  const [form,    setForm]    = useState(initialState);
  const [alert,   setAlert]   = useState(null);  // { type, message }
  const [loading, setLoading] = useState(false);

  const handleChange = e =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!form.name.trim() || form.name.trim().length < 2)
      return 'Please enter your full name (at least 2 characters).';
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      return 'Please enter a valid email address.';
    if (!/^[0-9]{10}$/.test(form.phone))
      return 'Phone number must be exactly 10 digits.';
    return null;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const err = validate();
    if (err) { setAlert({ type: 'error', message: err }); return; }

    setLoading(true);
    setAlert(null);
    try {
      const res = await axios.post('/api/consumers', form);
      setAlert({ type: 'success', message: res.data.message });
      setForm(initialState);
    } catch (err) {
      setAlert({
        type: 'error',
        message: err.response?.data?.message || 'Registration failed. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Join Our Community</h2>
        <p className="subtitle">Register to receive updates, offers, and more.</p>

        {alert && (
          <div className={`alert alert-${alert.type}`}>
            {alert.type === 'success' ? '✅ ' : '❌ '}{alert.message}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g. Aarav Sharma"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="e.g. aarav@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="10-digit mobile number"
              value={form.phone}
              onChange={handleChange}
              maxLength={10}
              autoComplete="tel"
            />
          </div>

          <button type="submit" className="form-submit" disabled={loading}>
            {loading ? 'Registering…' : 'Register Now 🌿'}
          </button>
        </form>
      </div>
    </div>
  );
}
