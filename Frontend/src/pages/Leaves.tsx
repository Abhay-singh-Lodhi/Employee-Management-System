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

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(7); // Default 7 leave requests per page

  const fetchLeaves = async (targetPage = page) => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/api/leaves', {
        params: {
          status,
          page: targetPage,
          pageSize,
        },
      });
      setLeaves(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load leave requests. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves(page);
  }, [status, page, pageSize]);

  const handleApprove = async (id: number) => {
    setActionId(id);
    try {
      await api.put(`/api/leaves/approve/${id}`);
      fetchLeaves();
    } catch (err) {
      console.error(err);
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
    } catch (err) {
      console.error(err);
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

  const avatarColors = [
    'linear-gradient(135deg, #2563eb, #1d4ed8)',
    'linear-gradient(135deg, #7c3aed, #6d28d9)',
    'linear-gradient(135deg, #16a34a, #15803d)',
    'linear-gradient(135deg, #ea580c, #c2410c)',
    'linear-gradient(135deg, #0284c7, #0369a1)',
    'linear-gradient(135deg, #e11d48, #be123c)',
  ];

  const getAvatarBg = (id: number) => avatarColors[id % avatarColors.length];

  return (
    <AdminLayout>
      <div className="lv-root-noscroll">
        {/* Top Header */}
        <div className="lv-header-compact">
          <div className="lv-header-left">
            <div className="lv-header-badge">🌴 Leave Management</div>
            <h1>Leave Requests</h1>
            <p>Review, approve, or reject employee leave applications.</p>
          </div>
        </div>

        {/* Summary Filter Pills */}
        <div className="lv-summary-compact">
          {[
            { label: 'All Requests', value: '', count: statusCounts.all, dot: '#2563eb' },
            { label: 'Pending', value: 'PENDING', count: statusCounts.pending, dot: '#d97706' },
            { label: 'Approved', value: 'APPROVED', count: statusCounts.approved, dot: '#16a34a' },
            { label: 'Rejected', value: 'REJECTED', count: statusCounts.rejected, dot: '#ef4444' },
          ].map((pill) => (
            <button
              key={pill.value}
              className={`lv-summary-pill-compact ${status === pill.value ? 'active-pill' : ''}`}
              onClick={() => {
                setStatus(pill.value);
                setPage(1);
              }}
            >
              <div className="pill-dot-compact" style={{ background: pill.dot }} />
              <div>
                <span className="pill-label-compact">{pill.label}</span>
              </div>
            </button>
          ))}

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="lv-filter-label">Filter:</span>
            <select
              className="lv-status-select-compact"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="lv-error-compact">
            <span>⚠️ {error}</span>
          </div>
        )}

        {/* Table Container */}
        <div className="lv-table-card-noscroll">
          <div className="lv-table-top-compact">
            <span className="lv-table-title">
              {status
                ? `${status.charAt(0) + status.slice(1).toLowerCase()} Requests`
                : 'All Leave Requests'}
            </span>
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
              <span className="lv-count-badge">Page {page} • {leaves.length} Records</span>
            </div>
          </div>

          <div className="lv-table-wrapper">
            <table className="lv-table-compact">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Duration</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* Skeleton Loader */}
                {loading &&
                  [1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <tr className="skeleton-row" key={i}>
                      <td><div className="skeleton-line" style={{ width: 130 }} /></td>
                      <td><div className="skeleton-line" style={{ width: 90 }} /></td>
                      <td><div className="skeleton-line" style={{ width: 90 }} /></td>
                      <td><div className="skeleton-line" style={{ width: 55 }} /></td>
                      <td><div className="skeleton-line" style={{ width: 150 }} /></td>
                      <td><div className="skeleton-line" style={{ width: 80 }} /></td>
                      <td style={{ textAlign: 'right' }}><div className="skeleton-line" style={{ width: 110, marginLeft: 'auto' }} /></td>
                    </tr>
                  ))}

                {/* Data Rows */}
                {!loading &&
                  leaves.map((leave) => (
                    <tr key={leave.id}>
                      <td>
                        <div className="lv-emp-cell">
                          <div
                            className="lv-avatar-compact"
                            style={{ background: getAvatarBg(leave.id) }}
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
                        <span className="lv-duration-badge-compact">
                          {getDuration(leave.startDate, leave.endDate)}
                        </span>
                      </td>
                      <td>
                        <span className="lv-reason-compact" title={leave.reason}>
                          {leave.reason}
                        </span>
                      </td>
                      <td>
                        <span className={`status-badge-compact ${leave.status}`}>
                          <span className="status-dot" />
                          {leave.status.charAt(0) + leave.status.slice(1).toLowerCase()}
                        </span>
                      </td>
                      <td>
                        {leave.status === 'PENDING' ? (
                          <div className="lv-actions-compact">
                            <button
                              className="lv-approve-btn-compact"
                              onClick={() => handleApprove(leave.id)}
                              disabled={actionId === leave.id}
                            >
                              ✓ Approve
                            </button>
                            <button
                              className="lv-reject-btn-compact"
                              onClick={() => handleReject(leave.id)}
                              disabled={actionId === leave.id}
                            >
                              ✕ Reject
                            </button>
                          </div>
                        ) : (
                          <div style={{ textAlign: 'right' }}>
                            <span className="lv-no-action">No action needed</span>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}

                {/* Empty State */}
                {!loading && leaves.length === 0 && (
                  <tr>
                    <td colSpan={7}>
                      <div className="lv-empty-compact">
                        <div className="lv-empty-icon">📋</div>
                        <h3>No leave requests found</h3>
                        <p>There are no {status ? status.toLowerCase() : ''} leave requests at the moment.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Sticky Bottom Pagination Bar */}
          <div className="lv-pagination-bar-compact">
            <div className="lv-pagination-info">
              Showing Page <span className="lv-page-num">{page}</span> (7 items per page)
            </div>
            <div className="lv-pagination-controls">
              <button
                className="lv-nav-btn-compact"
                disabled={page <= 1 || loading}
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              >
                ← Previous Page
              </button>
              <button
                className="lv-nav-btn-compact"
                disabled={leaves.length < pageSize || loading}
                onClick={() => setPage((prev) => prev + 1)}
              >
                Next Page →
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Leaves;
