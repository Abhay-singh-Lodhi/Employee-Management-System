import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import '../pages/styles/Sidebar.css';
function Sidebar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    try {
      localStorage.removeItem('role');
      await api.post('/api/logout');
      navigate('/login', { replace: true });
    } catch (error) {
      console.error(error);
    }
  };

  const navItems = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { to: '/employees', label: 'Employees', icon: '👥' },
    { to: '/leaves', label: 'Leaves', icon: '📋' },
  ];

  return (
    <>
      <button className="sidebar-toggle" onClick={() => setIsOpen(true)}>
        ☰
      </button>

      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-section-label">Main Menu</div>

        <ul className="sidebar-nav">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
              >
                <span className="sidebar-link-icon">{item.icon}</span>
                <span className="sidebar-link-label">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="sidebar-divider" />

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="sidebar-avatar">A</div>

            <div>
              <div className="sidebar-user-name">Administrator</div>
              <div className="sidebar-user-role">Admin · EMS Portal</div>
            </div>
          </div>

          <button className="sidebar-logout-btn" onClick={handleLogout}>
            🚪 Sign out
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
