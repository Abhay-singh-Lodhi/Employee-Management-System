import { NavLink, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import '../pages/styles/EmployeeSidebar.css';

function EmployeeSidebar() {
  const navigate = useNavigate();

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
    { to: '/employee/dashboard', label: 'Dashboard', icon: '📊' },
    { to: '/employee/apply-leave', label: 'Apply Leave', icon: '🗓️' },
    { to: '/employee/editpass', label: 'Edit Password', icon: '🔑' },
  ];

  return (
    <>
      <aside className="emp-sidebar">
        <div className="emp-sidebar-section-label">Main Menu</div>
        <ul className="emp-sidebar-nav">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) => `emp-sidebar-link${isActive ? ' active' : ''}`}
              >
                <span className="emp-sidebar-link-icon">{item.icon}</span>
                <span className="emp-sidebar-link-label">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="emp-sidebar-divider" />

        <div className="emp-sidebar-bottom">
          <div className="emp-sidebar-user">
            <div className="emp-sidebar-avatar">E</div>
            <div className="emp-sidebar-user-info">
              <div className="emp-sidebar-user-name">Employee</div>
              <div className="emp-sidebar-user-role">Employee · EMS Portal</div>
            </div>
          </div>

          <button className="emp-sidebar-logout-btn" onClick={handleLogout}>
            🚪 Sign out
          </button>
        </div>
      </aside>
    </>
  );
}

export default EmployeeSidebar;
