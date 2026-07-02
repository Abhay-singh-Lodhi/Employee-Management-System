import { useEffect, useState } from 'react';
import api from '../api/axios';
import type { Employee } from '../types/Employee';
import { Link } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import '../pages/styles/Employees.css';

function Employees() {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const departments = [
    'IT',
    'HR',
    'Finance',
    'Marketing',
    'Sales',
    'Support',
    'Operations',
    'Engineering',
  ];

  const departmentColors: Record<string, { bg: string; color: string }> = {
    IT: { bg: '#eff6ff', color: '#2563eb' },
    HR: { bg: '#fdf4ff', color: '#9333ea' },
    Finance: { bg: '#f0fdf4', color: '#16a34a' },
    Marketing: { bg: '#fff7ed', color: '#ea580c' },
    Sales: { bg: '#fefce8', color: '#ca8a04' },
    Support: { bg: '#f0f9ff', color: '#0284c7' },
    Operations: { bg: '#fff1f2', color: '#e11d48' },
    Engineering: { bg: '#f5f3ff', color: '#7c3aed' },
  };

  const getInitials = (name: string) =>
    name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

  const avatarColors = [
    '#2563eb',
    '#7c3aed',
    '#16a34a',
    '#ea580c',
    '#0284c7',
    '#e11d48',
    '#ca8a04',
    '#9333ea',
  ];

  const getAvatarColor = (id: number) => avatarColors[id % avatarColors.length];

  const fetchEmployees = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get(`/api/employees?keyword=${search}&department=${department}`);
      setEmployees(response.data);
    } catch (error) {
      console.error(error);
      setError('Failed to load employees. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id: number | undefined) => {
    if (!id) return;
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await api.delete(`/api/employees/${deleteId}`);
      setEmployees(employees.filter((e) => e.id !== deleteId));
    } catch (error) {
      console.error(error);
      setError('Failed to delete employee.');
    } finally {
      setDeleteId(null);
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') fetchEmployees();
  };

  return (
    <AdminLayout>
      <>
        <div className="emp-root mt-4">
          {/* Header */}
          <div className="emp-header">
            <div className="emp-header-left">
              <h1>Employees</h1>
              <p>Manage and view all employees in your organization.</p>
            </div>
            <Link to="/employees/add" className="add-emp-btn">
              ＋ Add Employee
            </Link>
          </div>

          {/* Search bar */}
          <div className="emp-search-bar">
            <div className="emp-search-wrap">
              <span className="emp-search-icon">🔍</span>
              <input
                type="text"
                className="emp-search-input"
                placeholder="Search by name or email…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleSearchKeyDown}
              />
            </div>
            <select
              className="emp-dept-select"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="">All Departments</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <button className="emp-search-btn" onClick={fetchEmployees}>
              🔍 Search
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="emp-error">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Table card */}
          <div className="emp-table-card">
            <div className="emp-table-top">
              <span className="emp-table-title">All Employees</span>
              <span className="emp-count-badge">{employees.length} total</span>
            </div>

            <table className="emp-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Employee</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* Skeleton */}
                {loading &&
                  [1, 2, 3, 4, 5].map((i) => (
                    <tr className="skeleton-row" key={i}>
                      <td>
                        <div className="skeleton-line" style={{ width: 32 }} />
                      </td>
                      <td>
                        <div className="skeleton-line" style={{ width: 140 }} />
                      </td>
                      <td>
                        <div className="skeleton-line" style={{ width: 180 }} />
                      </td>
                      <td>
                        <div className="skeleton-line" style={{ width: 90 }} />
                      </td>
                      <td>
                        <div className="skeleton-line" style={{ width: 110 }} />
                      </td>
                    </tr>
                  ))}

                {/* Data rows */}
                {!loading &&
                  employees.map((employee) => {
                    const dept = departmentColors[employee.department] ?? {
                      bg: '#f1f5f9',
                      color: '#475569',
                    };
                    return (
                      <tr key={employee.id}>
                        <td>
                          <span className="emp-id-badge">#{employee.id}</span>
                        </td>
                        <td>
                          <div className="emp-name-cell">
                            <div
                              className="emp-avatar"
                              style={{ background: getAvatarColor(employee.id ?? 0) }}
                            >
                              {getInitials(employee.name)}
                            </div>
                            <Link to={`/employees/${employee.id}`} className="emp-name-link">
                              {employee.name}
                            </Link>
                          </div>
                        </td>
                        <td>
                          <span className="emp-email">{employee.email}</span>
                        </td>
                        <td>
                          <span
                            className="dept-badge"
                            style={{ background: dept.bg, color: dept.color }}
                          >
                            {employee.department}
                          </span>
                        </td>
                        <td>
                          <span
                            className="ed-profile-role"
                            style={{
                              backgroundColor: employee.role === 'ADMIN' ? '#dc3545' : '#198754',
                              color: '#fff',
                              padding: '4px 10px',
                              borderRadius: '12px',
                              fontSize: '12px',
                              fontWeight: '600',
                              textTransform: 'uppercase',
                            }}
                          >
                            {employee.role}
                          </span>
                        </td>
                        <td>
                          <div className="emp-actions">
                            <Link to={`/employees/edit/${employee.id}`} className="action-edit-btn">
                              ✏️ Edit
                            </Link>
                            <button
                              className="action-delete-btn"
                              onClick={() => handleDelete(employee.id)}
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                {/* Empty state */}
                {!loading && employees.length === 0 && (
                  <tr>
                    <td colSpan={5}>
                      <div className="emp-empty">
                        <div className="emp-empty-icon">👥</div>
                        <h3>No employees found</h3>
                        <p>
                          Try adjusting your search or department filter, or add a new employee.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Confirm delete modal */}
        {deleteId && (
          <div className="modal-overlay" onClick={() => setDeleteId(null)}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <div className="modal-icon">🗑️</div>
              <h3>Delete employee?</h3>
              <p>
                This will permanently remove the employee and all their associated data. This action
                cannot be undone.
              </p>
              <div className="modal-actions">
                <button className="modal-cancel-btn" onClick={() => setDeleteId(null)}>
                  Cancel
                </button>
                <button className="modal-confirm-btn" onClick={confirmDelete}>
                  Yes, delete
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    </AdminLayout>
  );
}

export default Employees;
