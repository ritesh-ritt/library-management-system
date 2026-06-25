import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/',          label: 'Home'       },
  { to: '/menu',      label: 'Menu'       },
  { to: '/consumers', label: 'Register'   },
  { to: '/dashboard', label: 'Dashboard'  },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">🌿 What's Fare is Fair</Link>
      <ul className="navbar-links">
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link to={to} className={pathname === to ? 'active' : ''}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
