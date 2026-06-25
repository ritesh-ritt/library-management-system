import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: '🥗',
    title: 'About Us',
    desc: 'We are a local, community-driven restaurant focused on healthy, wholesome food made with love.',
  },
  {
    icon: '🍽️',
    title: 'Menu',
    desc: 'With a delicious listing, you have lots of tasty food to choose from. New items added daily.',
    link: { to: '/menu', label: 'View Menu' },
  },
  {
    icon: '🕐',
    title: 'Working Hours',
    desc: 'We try to stay open so you get the food you want, when you want it. Seven days a week.',
    link: { to: '/dashboard', label: 'View Hours' },
  },
];

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="hero">
        <span className="hero-tag">🌱 Fresh · Local · Healthy</span>
        <h1>
          Welcome to <span>What's</span><br />Fare is Fair
        </h1>
        <p>
          A community-driven restaurant where every dish is crafted with fresh, locally sourced
          ingredients that are good for you and kind to the earth.
        </p>
        <div className="hero-btns">
          <Link to="/menu"      className="btn btn-primary">Explore Menu</Link>
          <Link to="/consumers" className="btn btn-outline">Register Now</Link>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="section">
        <p className="hero-tag" style={{ color: 'var(--green-mid)', borderColor: 'var(--green-mid)', marginBottom: '1rem' }}>
          Why Choose Us
        </p>
        <h2 className="section-title">A Place You Can Trust</h2>
        <p className="section-subtitle">Everything we serve is made with care and transparency.</p>

        <div className="feature-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              {f.link && (
                <Link to={f.link.to} className="btn btn-primary btn-sm" style={{ marginTop: '1.2rem' }}>
                  {f.link.label}
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
