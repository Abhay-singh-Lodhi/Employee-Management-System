import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import '../pages/styles/Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const role = localStorage.getItem('role');
  const isAdmin = role === 'ADMIN';

  const adminLinks = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: '📊' },
    { label: 'Employees', path: '/admin/employees', icon: '👥' },
    { label: 'Leaves', path: '/admin/leaves', icon: '📋' },
  ];

  const employeeLinks = [
    { label: 'Dashboard', path: '/employee/dashboard', icon: '📊' },
    { label: 'Apply Leave', path: '/employee/apply-leave', icon: '🗓️' },
  ];

  const links = isAdmin ? adminLinks : employeeLinks;

  const handleLogout = () => {
    localStorage.removeItem('role');
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className="ems-nav">
        <div className="ems-nav-inner">
          <Link to={isAdmin ? '/admin/dashboard' : '/employee/dashboard'} className="nav-brand">
            <div className="nav-brand-icon">
              {' '}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
                <rect width="64" height="64" rx="12" fill="#2563EB" />
                <text
                  x="50%"
                  y="50%"
                  text-anchor="middle"
                  dominant-baseline="central"
                  font-family="Arial, Helvetica, sans-serif"
                  font-size="36"
                  font-weight="bold"
                  fill="white"
                >
                  W
                </text>
              </svg>
            </div>
            <span className="nav-brand-name">
              Work<span>Force</span>
            </span>
          </Link>

          <div className="nav-right">
            <span
              className="nav-role-badge"
              style={{
                fontSize: '11px',
                fontWeight: 600,
                padding: '3px 9px',
                borderRadius: '99px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                background: isAdmin ? 'rgba(37,99,235,0.18)' : 'rgba(34,197,94,0.15)',
                color: isAdmin ? '#60a5fa' : '#4ade80',
                border: `1px solid ${isAdmin ? 'rgba(96,165,250,0.35)' : 'rgba(74,222,128,0.35)'}`,
              }}
            >
              {isAdmin ? 'Admin' : 'Employee'}
            </span>
            <button className="nav-logout-btn" onClick={handleLogout}>
              🚪 Sign out
            </button>
            <button
              className="nav-hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <div className={`hamburger-bar ${menuOpen ? 'open' : ''}`} />
              <div className={`hamburger-bar ${menuOpen ? 'open' : ''}`} />
              <div className={`hamburger-bar ${menuOpen ? 'open' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="nav-mobile-drawer">
          <ul className="mobile-links">
            {links.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`mobile-nav-link ${isActive(link.path) ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{link.icon}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <button className="mobile-logout-btn" onClick={handleLogout}>
            🚪 Sign out
          </button>
        </div>
      )}
    </>
  );
}

export default Navbar;
