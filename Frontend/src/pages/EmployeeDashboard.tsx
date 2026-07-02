import { useEffect, useState } from 'react';
import api from '../api/axios';
import { Link } from 'react-router-dom';
import type { EmployeeDetails } from '../types/EmployeeDetails';
import EmployeeLayout from '../layouts/EmployeeLayout';
import { CheckCircle, Clock3, FileText, XCircle } from 'lucide-react';
import { Mail, Phone, Building2, CalendarDays } from 'lucide-react';
import '../pages/styles/EmployeeDashboard.css';

function EmployeeDashboard() {
  const [dashboard, setDashboard] = useState<EmployeeDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await api.get('/api/employee/dashboard');
        setDashboard(response.data);
      } catch (error) {
        console.error(error);
        setError('Failed to load your dashboard. Please refresh.');
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, []);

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

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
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
    <EmployeeLayout>
      <>
        <div className="emd-root">
          {error && (
            <div className="emd-error">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {loading && (
            <div className="emd-profile-card">
              <div className="emd-skel-line" style={{ width: 68, height: 68, borderRadius: 16 }} />
              <div style={{ flex: 1 }}>
                <div
                  className="emd-skel-line"
                  style={{ width: 160, height: 20, marginBottom: 10 }}
                />
                <div
                  className="emd-skel-line"
                  style={{ width: 100, height: 13, marginBottom: 18 }}
                />
                <div style={{ display: 'flex', gap: 22 }}>
                  <div className="emd-skel-line" style={{ width: 130, height: 13 }} />
                  <div className="emd-skel-line" style={{ width: 130, height: 13 }} />
                </div>
              </div>
            </div>
          )}

          {!loading && !dashboard && !error && (
            <div className="emd-empty">
              <div className="emd-empty-icon">🔍</div>
              <h3>Employee not found</h3>
              <p>We couldn't locate your employee record. Please contact HR.</p>
            </div>
          )}

          {!loading &&
            dashboard &&
            (() => {
              const employee = dashboard.employee;
              const totalLeaves = dashboard.leaveRequests.length;
              const approvedLeaves = dashboard.leaveRequests.filter(
                (l) => l.status === 'APPROVED',
              ).length;
              const pendingLeaves = dashboard.leaveRequests.filter(
                (l) => l.status === 'PENDING',
              ).length;
              const rejectedLeaves = dashboard.leaveRequests.filter(
                (l) => l.status === 'REJECTED',
              ).length;
              const dept = departmentColors[employee.department] ?? {
                bg: '#f1f5f9',
                color: '#475569',
              };

              return (
                <>
                  <div className="emd-welcome mt-3">
                    <div className="emd-welcome-left">
                      <div className="emd-greeting">{getGreeting()} 👋</div>
                      <h1>Welcome, {employee.name}</h1>
                    </div>
                    <Link to="/employee/apply-leave" className="emd-apply-btn">
                      🗓️ Apply for Leave
                    </Link>
                  </div>

                  <div className="emd-profile-card">
                    <div className="emd-avatar-lg">{getInitials(employee.name)}</div>
                    <div className="emd-profile-main">
                      <div className="emd-profile-top">
                        <span className="emd-profile-name">{employee.name}</span>
                        <span className={`emd-status-pill ${employee.status}`}>
                          <span className="emd-status-dot" />
                          {employee.status}
                        </span>
                      </div>
                      <div className="emd-profile-role">{employee.role}</div>

                      <div className="emd-info-grid">
                        <div className="emd-info-item">
                          <span className="emd-info-label">Email</span>
                          <span className="emd-info-value ms-1">
                            <Mail size={16} strokeWidth={2} className={'me-2'} />
                            {employee.email}
                          </span>
                        </div>
                        <div className="emd-info-item">
                          <span className="emd-info-label">Phone</span>
                          <span className="emd-info-value ms-1">
                            <Phone size={16} strokeWidth={2} className={'me-2'} />
                            {employee.phone}
                          </span>
                        </div>
                        <div className="emd-info-item">
                          <span className="emd-info-label">Department</span>
                          <span className="emd-info-value">
                            <span className="emd-info-value ms-1 ">
                              <Building2 size={16} strokeWidth={2} className={'me-2'} />
                              <span
                                className="dept-badge"
                                style={{
                                  background: dept.bg,
                                  color: dept.color,
                                }}
                              >
                                {employee.department}
                              </span>
                            </span>
                          </span>
                        </div>
                        <div className="emd-info-item">
                          <span className="emd-info-label">Joining Date</span>
                          <span className="emd-info-value ms-1">
                            <CalendarDays size={16} strokeWidth={2} className={'me-2'} />
                            {formatDate(employee.joining_date)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="emd-stats-grid">
                    <div className="emd-stat-card">
                      <div className="emd-stat-icon" style={{ background: '#eff6ff' }}>
                        <FileText size={22} />
                      </div>
                      <div>
                        <div className="emd-stat-value">{totalLeaves}</div>
                        <div className="emd-stat-label">Total Leaves</div>
                      </div>
                    </div>
                    <div className="emd-stat-card">
                      <div className="emd-stat-icon" style={{ background: '#f0fdf4' }}>
                        <CheckCircle size={22} />
                      </div>
                      <div>
                        <div className="emd-stat-value">{approvedLeaves}</div>
                        <div className="emd-stat-label">Approved</div>
                      </div>
                    </div>
                    <div className="emd-stat-card">
                      <div className="emd-stat-icon" style={{ background: '#fffbeb' }}>
                        <Clock3 size={22} />
                      </div>
                      <div>
                        <div className="emd-stat-value">{pendingLeaves}</div>
                        <div className="emd-stat-label">Pending</div>
                      </div>
                    </div>
                    <div className="emd-stat-card">
                      <div className="emd-stat-icon" style={{ background: '#fef2f2' }}>
                        <XCircle size={22} />
                      </div>
                      <div>
                        <div className="emd-stat-value">{rejectedLeaves}</div>
                        <div className="emd-stat-label">Rejected</div>
                      </div>
                    </div>
                  </div>

                  <div className="emd-history-card">
                    <div className="emd-history-top">
                      <span className="emd-history-title">My Leave History</span>
                      <span className="emd-count-badge">{totalLeaves} total</span>
                    </div>

                    <table className="emd-table">
                      <thead>
                        <tr>
                          <th>Start Date</th>
                          <th>End Date</th>
                          <th>Reason</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dashboard.leaveRequests.map((leave) => (
                          <tr key={leave.id}>
                            <td>{formatDate(leave.startDate)}</td>
                            <td>{formatDate(leave.endDate)}</td>
                            <td>
                              <span className="emd-reason" title={leave.reason}>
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
                              <div className="emd-empty">
                                <div className="emd-empty-icon">🌴</div>
                                <h3>No leave requests yet</h3>
                                <p>When you apply for leave, it'll show up here.</p>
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
    </EmployeeLayout>
  );
}

export default EmployeeDashboard;
