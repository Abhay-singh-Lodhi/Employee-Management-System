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

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(7); // Default 7 employees per page as requested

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
      ?.split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) ?? '?';

  const avatarColors = [
    'linear-gradient(135deg, #2563eb, #1d4ed8)',
    'linear-gradient(135deg, #7c3aed, #6d28d9)',
    'linear-gradient(135deg, #16a34a, #15803d)',
    'linear-gradient(135deg, #ea580c, #c2410c)',
    'linear-gradient(135deg, #0284c7, #0369a1)',
    'linear-gradient(135deg, #e11d48, #be123c)',
    'linear-gradient(135deg, #ca8a04, #a16207)',
    'linear-gradient(135deg, #9333ea, #7e22ce)',
  ];

  const getAvatarBg = (id: number) => avatarColors[id % avatarColors.length];

  const fetchEmployees = async (targetPage = page) => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/api/employees', {
        params: {
          keyword: search,
          department,
          page: targetPage,
          pageSize,
        },
      });
      setEmployees(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load employees. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees(page);
  }, [page, department, pageSize]);

  const handleDelete = (id: number | undefined) => {
    if (!id) return;
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await api.delete(`/api/employees/${deleteId}`);
      setEmployees(employees.filter((e) => e.id !== deleteId));
    } catch (err) {
      console.error(err);
      setError('Failed to delete employee.');
    } finally {
      setDeleteId(null);
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setPage(1);
      fetchEmployees(1);
    }
  };

  const handleClearFilters = () => {
    setSearch('');
    setDepartment('');
    setPage(1);
  };

  return (
    <AdminLayout>
      <div className="emp-root-noscroll">
        {/* Top Header Card */}
        <div className="emp-header-compact">
          <div className="emp-header-left">
            <div className="emp-header-badge">👥 Employee Directory</div>
            <h1>Employee Directory</h1>
            <p>Manage and view team members in a single screen dashboard.</p>
          </div>
          <Link to="/employees/add" className="add-emp-btn-compact">
            <span>＋ Add Employee</span>
          </Link>
        </div>

        {/* Search & Filter Control Bar */}
        <div className="emp-search-bar-compact">
          <div className="emp-search-wrap">
            <span className="emp-search-icon">🔍</span>
            <input
              type="text"
              className="emp-search-input-compact"
              placeholder="Search by name or email... (Enter)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearchKeyDown}
            />
          </div>
          <select
            className="emp-dept-select-compact"
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <button
            className="emp-search-btn-compact"
            onClick={() => {
              setPage(1);
              fetchEmployees(1);
            }}
          >
            Search
          </button>

          {(search || department) && (
            <button className="emp-reset-btn-compact" onClick={handleClearFilters}>
              Clear Filters
            </button>
          )}
        </div>

        {/* Error Alert */}
        {error && (
          <div className="emp-error-compact">
            <span>⚠️ {error}</span>
          </div>
        )}

        {/* Table Card Container */}
        <div className="emp-table-card-noscroll">
          <div className="emp-table-top-compact">
            <span className="emp-table-title">Employees List</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <label style={{ fontSize: '12px', color: '#64748b', fontWeight: 500 }}>Rows per page:</label>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                style={{
                  padding: '3px 8px',
                  borderRadius: '6px',
                  border: '1px solid #cbd5e1',
                  fontSize: '12px',
                  background: '#f8fafc',
                }}
              >
                <option value={7}>7</option>
                <option value={5}>5</option>
                <option value={8}>8</option>
                <option value={10}>10</option>
              </select>
              <span className="emp-count-badge">Page {page} • {employees.length} Records</span>
            </div>
          </div>

          <div className="emp-table-wrapper">
            <table className="emp-table-compact">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Employee</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* Skeleton Loader */}
                {loading &&
                  [1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <tr className="skeleton-row" key={i}>
                      <td><div className="skeleton-line" style={{ width: 30 }} /></td>
                      <td><div className="skeleton-line" style={{ width: 140 }} /></td>
                      <td><div className="skeleton-line" style={{ width: 160 }} /></td>
                      <td><div className="skeleton-line" style={{ width: 80 }} /></td>
                      <td><div className="skeleton-line" style={{ width: 70 }} /></td>
                      <td style={{ textAlign: 'right' }}><div className="skeleton-line" style={{ width: 100, marginLeft: 'auto' }} /></td>
                    </tr>
                  ))}

                {/* Data Rows */}
                {!loading &&
                  employees.map((employee) => {
                    const dept = departmentColors[employee.department] ?? {
                      bg: '#f1f5f9',
                      color: '#475569',
                    };
                    return (
                      <tr key={employee.id}>
                        <td>
                          <span className="emp-id-badge-compact">#{employee.id}</span>
                        </td>
                        <td>
                          <div className="emp-name-cell">
                            <div
                              className="emp-avatar-compact"
                              style={{ background: getAvatarBg(employee.id ?? 0) }}
                            >
                              {getInitials(employee.name)}
                            </div>
                            <Link to={`/employees/${employee.id}`} className="emp-name-link">
                              {employee.name}
                            </Link>
                          </div>
                        </td>
                        <td>
                          <span className="emp-email-compact">{employee.email}</span>
                        </td>
                        <td>
                          <span
                            className="dept-badge-compact"
                            style={{ background: dept.bg, color: dept.color }}
                          >
                            {employee.department}
                          </span>
                        </td>
                        <td>
                          <span
                            className="role-badge-compact"
                            style={{
                              backgroundColor: employee.role === 'ADMIN' ? '#fee2e2' : '#dcfce7',
                              color: employee.role === 'ADMIN' ? '#991b1b' : '#166534',
                            }}
                          >
                            {employee.role}
                          </span>
                        </td>
                        <td>
                          <div className="emp-actions-compact">
                            <Link to={`/employees/edit/${employee.id}`} className="action-edit-btn-compact">
                              ✏️ Edit
                            </Link>
                            <button
                              className="action-delete-btn-compact"
                              onClick={() => handleDelete(employee.id)}
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                {/* Empty State */}
                {!loading && employees.length === 0 && (
                  <tr>
                    <td colSpan={6}>
                      <div className="emp-empty-compact">
                        <div className="emp-empty-icon">👥</div>
                        <h3>No employees found</h3>
                        <p>Adjust your search criteria or clear filters.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Sticky Bottom Pagination Bar */}
          <div className="emp-pagination-bar-compact">
            <div className="emp-pagination-info">
              Showing Page <span className="emp-page-num">{page}</span> (7 items per page)
            </div>
            <div className="emp-pagination-controls">
              <button
                className="emp-nav-btn-compact"
                disabled={page <= 1 || loading}
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              >
                ← Previous Page
              </button>
              <button
                className="emp-nav-btn-compact"
                disabled={employees.length < pageSize || loading}
                onClick={() => setPage((prev) => prev + 1)}
              >
                Next Page →
              </button>
            </div>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {deleteId && (
          <div className="modal-overlay" onClick={() => setDeleteId(null)}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <div className="modal-icon">🗑️</div>
              <h3>Delete Employee?</h3>
              <p>Are you sure you want to remove this employee record?</p>
              <div className="modal-actions">
                <button className="modal-cancel-btn" onClick={() => setDeleteId(null)}>
                  Cancel
                </button>
                <button className="modal-confirm-btn" onClick={confirmDelete}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default Employees;
