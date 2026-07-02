import { useEffect, useState } from 'react';
import api from '../api/axios';
import type { DashboardStats } from '../types/DashboardStats';
import AdminLayout from '../layouts/AdminLayout.tsx';
import { Users, CheckCircle, Clock3, XCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import '../pages/styles/AdminDashboard.css';

function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/api/dashboard/stats');
        setStats(response.data);
      } catch (error) {
        console.error(error);
        setError('Failed to load dashboard stats. Please refresh.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const cards = stats
    ? [
        {
          label: 'Total Employees',
          value: stats.totalEmployees,
          icon: <Users size={22} />,
          color: '#2563eb',
        },
        {
          label: 'Approved Leaves',
          value: stats.approvedLeaves,
          icon: <CheckCircle size={22} />,
          color: '#22c55e',
        },
        {
          label: 'Pending Leaves',
          value: stats.pendingLeaves,
          icon: <Clock3 size={22} />,
          color: '#f59e0b',
        },
        {
          label: 'Rejected Leaves',
          value: stats.rejectedLeaves,
          icon: <XCircle size={22} />,
          color: '#ef4444',
        },
      ]
    : [];

  const chartData = stats
    ? [
        {
          name: 'Approved',
          value: stats.approvedLeaves,
          color: '#22c55e',
        },
        {
          name: 'Pending',
          value: stats.pendingLeaves,
          color: '#f59e0b',
        },
        {
          name: 'Rejected',
          value: stats.rejectedLeaves,
          color: '#ef4444',
        },
      ]
    : [];

  return (
    <AdminLayout>
      <>
        <div className="dashboard mt-5">
          <div className="welcome-banner">
            <div>
              <h2>Welcome Back, Admin 👋</h2>
              <p>Manage employees and monitor leave requests.</p>
            </div>

            <div className="today-date">{new Date().toLocaleDateString()}</div>
          </div>

          {error && <div className="error-banner">{error}</div>}

          {loading && <div className="loading-box">Loading dashboard...</div>}

          {!loading && (
            <>
              <div className="stats-grid">
                {cards.map((card) => (
                  <div className="stat-card" key={card.label}>
                    <div className="stat-icon" style={{ color: card.color }}>
                      {card.icon}
                    </div>

                    <div>
                      <h2>{card.value}</h2>
                      <p>{card.label}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="analytics-grid">
                <div className="dashboard-card">
                  <h3>Leave Analytics</h3>

                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={chartData} dataKey="value" outerRadius={100} label>
                        {chartData.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Pie>

                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="dashboard-card">
                  <h3>Organization Summary</h3>

                  <div className="summary-item">
                    <span>Total Employees</span>
                    <strong>{stats?.totalEmployees}</strong>
                  </div>

                  <div className="summary-item">
                    <span>Approved Leaves</span>
                    <strong>{stats?.approvedLeaves}</strong>
                  </div>

                  <div className="summary-item">
                    <span>Pending Leaves</span>
                    <strong>{stats?.pendingLeaves}</strong>
                  </div>

                  <div className="summary-item">
                    <span>Rejected Leaves</span>
                    <strong>{stats?.rejectedLeaves}</strong>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </>
    </AdminLayout>
  );
}

export default AdminDashboard;
