import { useEffect, useState } from 'react';
import api from '../api/axios';
import type { LeaveRequest } from '../types/LeaveRequest';
import AdminLayout from '../layouts/AdminLayout.tsx';
import '../pages/styles/Leaves.css';
function Leaves() {
  const [status, setStatus] = useState('');
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionId, setActionId] = useState<number | null>(null);

  const fetchLeaves = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get(`/api/leaves?status=${status}`);
      setLeaves(response.data);
    } catch (error) {
      console.error(error);
      setError('Failed to load leave requests. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, [status]);

  const handleApprove = async (id: number) => {
    setActionId(id);
    try {
      await api.put(`/api/leaves/approve/${id}`);
      fetchLeaves();
    } catch (error) {
      console.error(error);
      setError('Failed to approve leave request.');
    } finally {
      setActionId(null);
    }
  };

  const handleReject = async (id: number) => {
    setActionId(id);
    try {
      await api.put(`/api/leaves/reject/${id}`);
      fetchLeaves();
    } catch (error) {
      console.error(error);
      setError('Failed to reject leave request.');
    } finally {
      setActionId(null);
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getDuration = (start: string, end: string) => {
    if (!start || !end) return null;
    const days =
      Math.ceil((new Date(end).getTime() - new Date(start).getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return `${days} day${days !== 1 ? 's' : ''}`;
  };

  const statusCounts = {
    all: leaves.length,
    pending: leaves.filter((l) => l.status === 'PENDING').length,
    approved: leaves.filter((l) => l.status === 'APPROVED').length,
    rejected: leaves.filter((l) => l.status === 'REJECTED').length,
  };

  const getInitials = (name: string) =>
    name
      ?.split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) ?? '?';

  const avatarColors = ['#2563eb', '#7c3aed', '#16a34a', '#ea580c', '#0284c7', '#e11d48'];
  const getAvatarColor = (id: number) => avatarColors[id % avatarColors.length];

  return (
    <AdminLayout>
      <>
        <div className="lv-root mt-5">
          {/* Header */}
          <div className="lv-header">
            <div>
              <h1>Leave Requests</h1>
              <p>Review and manage employee leave applications.</p>
            </div>
          </div>

          {/* Summary pills */}
          <div className="lv-summary">
            {[
              { label: 'All Requests', value: '', count: statusCounts.all, dot: '#64748b' },
              { label: 'Pending', value: 'PENDING', count: statusCounts.pending, dot: '#d97706' },
              {
                label: 'Approved',
                value: 'APPROVED',
                count: statusCounts.approved,
                dot: '#16a34a',
              },
              {
                label: 'Rejected',
                value: 'REJECTED',
                count: statusCounts.rejected,
                dot: '#ef4444',
              },
            ].map((pill) => (
              <button
                key={pill.value}
                className={`lv-summary-pill ${status === pill.value ? 'active-pill' : ''}`}
                onClick={() => setStatus(pill.value)}
              >
                <div className="pill-dot" style={{ background: pill.dot }} />
                <div>
                  <div className="pill-count">{pill.count}</div>
                  <div className="pill-label">{pill.label}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Filter row */}
          <div className="lv-filter-row">
            <span className="lv-filter-label">Filter by status:</span>
            <select
              className="lv-status-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          {/* Error */}
          {error && (
            <div className="lv-error">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Table card */}
          <div className="lv-table-card">
            <div className="lv-table-top">
              <span className="lv-table-title">
                {status
                  ? `${status.charAt(0) + status.slice(1).toLowerCase()} Requests`
                  : 'All Leave Requests'}
              </span>
              <span className="lv-count-badge">{leaves.length} total</span>
            </div>

            <table className="lv-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Duration</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* Skeleton */}
                {loading &&
                  [1, 2, 3, 4].map((i) => (
                    <tr key={i}>
                      <td>
                        <div className="skeleton-line" style={{ width: 130 }} />
                      </td>
                      <td>
                        <div className="skeleton-line" style={{ width: 90 }} />
                      </td>
                      <td>
                        <div className="skeleton-line" style={{ width: 90 }} />
                      </td>
                      <td>
                        <div className="skeleton-line" style={{ width: 55 }} />
                      </td>
                      <td>
                        <div className="skeleton-line" style={{ width: 150 }} />
                      </td>
                      <td>
                        <div className="skeleton-line" style={{ width: 80 }} />
                      </td>
                      <td>
                        <div className="skeleton-line" style={{ width: 110 }} />
                      </td>
                    </tr>
                  ))}

                {/* Data rows */}
                {!loading &&
                  leaves.map((leave) => (
                    <tr key={leave.id}>
                      <td>
                        <div className="lv-emp-cell">
                          <div
                            className="lv-avatar"
                            style={{ background: getAvatarColor(leave.id) }}
                          >
                            {getInitials(leave.employeeName)}
                          </div>
                          <span className="lv-emp-name">{leave.employeeName}</span>
                        </div>
                      </td>
                      <td>
                        <span className="lv-date-main">{formatDate(leave.startDate)}</span>
                      </td>
                      <td>
                        <span className="lv-date-main">{formatDate(leave.endDate)}</span>
                      </td>
                      <td>
                        <span className="lv-duration-badge">
                          {getDuration(leave.startDate, leave.endDate)}
                        </span>
                      </td>
                      <td>
                        <span className="lv-reason" title={leave.reason}>
                          {leave.reason}
                        </span>
                      </td>
                      <td>
                        <span className={`status-badge ${leave.status}`}>
                          <span className="status-dot" />
                          {leave.status.charAt(0) + leave.status.slice(1).toLowerCase()}
                        </span>
                      </td>
                      <td>
                        {leave.status === 'PENDING' ? (
                          <div className="lv-actions">
                            <button
                              className="lv-approve-btn"
                              onClick={() => handleApprove(leave.id)}
                              disabled={actionId === leave.id}
                            >
                              ✓ Approve
                            </button>
                            <button
                              className="lv-reject-btn"
                              onClick={() => handleReject(leave.id)}
                              disabled={actionId === leave.id}
                            >
                              ✕ Reject
                            </button>
                          </div>
                        ) : (
                          <span className="lv-no-action">No action needed</span>
                        )}
                      </td>
                    </tr>
                  ))}

                {/* Empty */}
                {!loading && leaves.length === 0 && (
                  <tr>
                    <td colSpan={7}>
                      <div className="lv-empty">
                        <div className="lv-empty-icon">📋</div>
                        <h3>No leave requests found</h3>
                        <p>
                          There are no {status ? status.toLowerCase() : ''} leave requests at the
                          moment.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </>
    </AdminLayout>
  );
}

export default Leaves;
