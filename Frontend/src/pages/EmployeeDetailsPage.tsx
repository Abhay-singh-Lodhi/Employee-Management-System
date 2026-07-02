import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api/axios';
import type { EmployeeDetails } from '../types/EmployeeDetails';
import AdminLayout from '../layouts/AdminLayout';
import '../pages/styles/EmployeeDetailsPage.css';

function EmployeeDetailsPage() {
  const { id } = useParams();
  const [details, setDetails] = useState<EmployeeDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await api.get(`/api/employees/${id}/details`);
        setDetails(response.data);
      } catch (error) {
        console.error(error);
        setError('Failed to load employee details. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  const getInitials = (name: string) =>
    name
      ?.split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) ?? '?';

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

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

  return (
    <AdminLayout>
      <>
        <div className="ed-root mt-4 ms-4">
          {/* Header */}
          <div className="ed-header">
            <Link to="/employees" className="ed-back-btn">
              ← Back
            </Link>
            <h1>Employee Details</h1>
          </div>

          {error && (
            <div className="ed-error">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div className="ed-profile-card">
              <div className="ed-skel-line" style={{ width: 76, height: 76, borderRadius: 18 }} />
              <div style={{ flex: 1 }}>
                <div
                  className="ed-skel-line"
                  style={{ width: 180, height: 22, marginBottom: 10 }}
                />
                <div
                  className="ed-skel-line"
                  style={{ width: 120, height: 14, marginBottom: 20 }}
                />
                <div style={{ display: 'flex', gap: 24 }}>
                  <div className="ed-skel-line" style={{ width: 140, height: 14 }} />
                  <div className="ed-skel-line" style={{ width: 140, height: 14 }} />
                  <div className="ed-skel-line" style={{ width: 140, height: 14 }} />
                </div>
              </div>
            </div>
          )}

          {!loading &&
            details &&
            (() => {
              const totalLeaves = details.leaveRequests.length;
              const approvedLeaves = details.leaveRequests.filter(
                (l) => l.status === 'APPROVED',
              ).length;
              const pendingLeaves = details.leaveRequests.filter(
                (l) => l.status === 'PENDING',
              ).length;
              const rejectedLeaves = details.leaveRequests.filter(
                (l) => l.status === 'REJECTED',
              ).length;
              const dept = departmentColors[details.employee.department] ?? {
                bg: '#f1f5f9',
                color: '#475569',
              };

              return (
                <>
                  {/* Profile card */}
                  <div className="ed-profile-card">
                    {/*  Abhay singh -> AS  */}
                    <div className="ed-avatar-lg">{getInitials(details.employee.name)}</div>
                    <div className="ed-profile-main">
                      <div className="ed-profile-top">
                        <span className="ed-profile-name">{details.employee.name}</span>
                        <span className={`ed-status-pill ${details.employee.status}`}>
                          <span className="ed-status-dot" />
                          {details.employee.status}
                        </span>
                      </div>
                      <div className="ed-profile-role">{details.employee.role}</div>

                      <div className="ed-info-grid">
                        <div className="ed-info-item">
                          <span className="ed-info-label">Email</span>
                          <span className="ed-info-value">✉️ {details.employee.email}</span>
                        </div>
                        <div className="ed-info-item">
                          <span className="ed-info-label">Department</span>
                          <span className="ed-info-value">
                            <span
                              className="dept-badge"
                              style={{ background: dept.bg, color: dept.color }}
                            >
                              {details.employee.department}
                            </span>
                          </span>
                        </div>
                        <div className="ed-info-item">
                          <span className="ed-info-label">Salary</span>
                          <span className="ed-info-value">
                            💰 ₹{details.employee.salary?.toLocaleString()}
                          </span>
                        </div>
                        <div className="ed-info-item">
                          <span className="ed-info-label">Joining Date</span>
                          <span className="ed-info-value">
                            📅 {formatDate(details.employee.joining_date)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <Link to={`/employees/edit/${id}`} className="ed-edit-btn">
                      ✏️ Edit Employee
                    </Link>
                  </div>

                  {/* Stat cards */}
                  <div className="ed-stats-grid">
                    <div className="ed-stat-card">
                      <div className="ed-stat-icon" style={{ background: '#eff6ff' }}>
                        📋
                      </div>
                      <div>
                        <div className="ed-stat-value">{totalLeaves}</div>
                        <div className="ed-stat-label">Total Leaves</div>
                      </div>
                    </div>
                    <div className="ed-stat-card">
                      <div className="ed-stat-icon" style={{ background: '#f0fdf4' }}>
                        ✅
                      </div>
                      <div>
                        <div className="ed-stat-value">{approvedLeaves}</div>
                        <div className="ed-stat-label">Approved</div>
                      </div>
                    </div>
                    <div className="ed-stat-card">
                      <div className="ed-stat-icon" style={{ background: '#fffbeb' }}>
                        🕐
                      </div>
                      <div>
                        <div className="ed-stat-value">{pendingLeaves}</div>
                        <div className="ed-stat-label">Pending</div>
                      </div>
                    </div>
                    <div className="ed-stat-card">
                      <div className="ed-stat-icon" style={{ background: '#fef2f2' }}>
                        ❌
                      </div>
                      <div>
                        <div className="ed-stat-value">{rejectedLeaves}</div>
                        <div className="ed-stat-label">Rejected</div>
                      </div>
                    </div>
                  </div>

                  {/* History */}
                  <div className="ed-history-card">
                    <div className="ed-history-top">
                      <span className="ed-history-title">Leave History</span>
                      <span className="ed-count-badge">{totalLeaves} total</span>
                    </div>

                    <table className="ed-table">
                      <thead>
                        <tr>
                          <th>Start Date</th>
                          <th>End Date</th>
                          <th>Reason</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {details.leaveRequests.map((leave) => (
                          <tr key={leave.id}>
                            <td>{formatDate(leave.startDate)}</td>
                            <td>{formatDate(leave.endDate)}</td>
                            <td>
                              <span className="ed-reason" title={leave.reason}>
                                {leave.reason}
                              </span>
                            </td>
                            <td>
                              <span className={`status-badge ${leave.status}`}>
                                <span className="status-dot" />
                                {leave.status.charAt(0) + leave.status.slice(1).toLowerCase()}
                              </span>
                            </td>
                          </tr>
                        ))}

                        {totalLeaves === 0 && (
                          <tr>
                            <td colSpan={4}>
                              <div className="ed-empty">
                                <div className="ed-empty-icon">📋</div>
                                <h3>No leave history</h3>
                                <p>This employee hasn't submitted any leave requests yet.</p>
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </>
              );
            })()}
        </div>
      </>
    </AdminLayout>
  );
}

export default EmployeeDetailsPage;
