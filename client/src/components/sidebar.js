// src/components/Sidebar.js

/*import { Link, useLocation } from 'react-router-dom';
import './sidebar.css';

const navItems = [
  { name: 'Dashboard', path: '/' },
  { name: 'Patients', path: '/patients' },
  { name: 'Appointments', path: '/appointments' },
  { name: 'Billing', path: '/billing' },
  { name: 'Pharmacy', path: '/pharmacy' },
  { name: 'Inventory', path: '/inventory' },
  { name: 'Lab & Radiology', path: '/lab' },
  { name: 'Staff', path: '/staff' },
  { name: 'HR', path: '/hr' },
  { name: 'Reports', path: '/reports' },
];

export default function Sidebar() {
  const { pathname } = useLocation();

  return (
    <div className="sidebar">
      <h3 className="logo">🏥 HMS</h3>
      <ul className="nav-list">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`nav-link ${pathname === item.path ? 'active' : ''}`}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}*/

import { Link, useLocation, useNavigate } from 'react-router-dom';
import './sidebar.css';

const navItems = [
  { name: 'Dashboard', path: '/' },
  { name: 'Patients', path: '/patients' },
  { name: 'Appointments', path: '/appointments' },
  { name: 'Billing', path: '/billing' },
  { name: 'Pharmacy', path: '/pharmacy' },
  { name: 'Inventory', path: '/inventory' },
  { name: 'Lab & Radiology', path: '/lab' },
  { name: 'Staff', path: '/staff' },
  { name: 'HR', path: '/hr' },
  { name: 'Reports', path: '/reports' },
];

export default function Sidebar({ role, setToken }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setToken(null); // App.js will hide sidebar and redirect
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <h3 className="logo">🏥 HMS</h3>
      <ul className="nav-list">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`nav-link ${pathname === item.path ? 'active' : ''}`}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 'auto' }}>
        <button className="logout-button" onClick={handleLogout}>
          🔓 Logout
        </button>
      </div>
    </div>
  );
}

