import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import EmployeeLayout from '../layouts/EmployeeLayout';
import '../pages/styles/ApplyLeave.css';
import { CalendarDays, Send, Info, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react';

function ApplyLeave() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    reason: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getDuration = () => {
    if (!formData.startDate || !formData.endDate) return null;
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    if (end < start) return 'invalid';
    const days = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return days;
  };

  const duration = getDuration();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (duration === 'invalid') {
      setError('End date cannot be before the start date.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/api/employee/leaves', formData);
      setSuccess('Leave request submitted! Redirecting to your dashboard…');
      setTimeout(() => navigate('/employee/dashboard'), 1600);
    } catch (error) {
      console.error(error);
      setError('Failed to submit leave request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reasonLength = formData.reason.length;

  return (
    <EmployeeLayout>
      <>
        <div className="al-root">
          {/* Header */}
          <div className="al-header">
            <button
              type="button"
              className="al-back-btn"
              onClick={() => navigate('/employee/dashboard')}
            >
              <>
                <ArrowLeft size={16} />
                Back
              </>
            </button>
            <div className="al-header-text">
              <h1>Apply for Leave</h1>
              <p>Submit a leave request for your manager's approval.</p>
            </div>
          </div>

          {/* Banners */}
          {error && (
            <div className="al-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}
          {success && (
            <div className="al-success">
              <CheckCircle size={18} />
              <span>{success}</span>
            </div>
          )}

          {/* Card */}
          <div className="al-card">
            <div className="al-card-header">
              <div className="al-card-header-icon">
                <CalendarDays size={24} />
              </div>
              <div>
                <h2>Leave Request Details</h2>
                <p>All fields are required</p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="al-card-body">
                <div className="al-form-grid">
                  <div className="al-form-group">
                    <label className="al-label" htmlFor="startDate">
                      Start Date<span className="al-required">*</span>
                    </label>
                    <div className="al-input-wrap">
                      <span className="al-input-icon">
                        <CalendarDays size={16} />
                      </span>
                      <input
                        id="startDate"
                        className={`al-input ${duration === 'invalid' ? 'al-input-error' : ''}`}
                        type="date"
                        name="startDate"
                        min={today}
                        value={formData.startDate}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="al-form-group">
                    <label className="al-label" htmlFor="endDate">
                      End Date<span className="al-required">*</span>
                    </label>
                    <div className="al-input-wrap">
                      <span className="al-input-icon">📅</span>
                      <input
                        id="endDate"
                        className={`al-input ${duration === 'invalid' ? 'al-input-error' : ''}`}
                        type="date"
                        name="endDate"
                        min={formData.startDate || today}
                        value={formData.endDate}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Duration preview */}
                  {duration && (
                    <div
                      className={`al-duration-banner ${duration === 'invalid' ? 'al-duration-error' : ''}`}
                    >
                      {duration === 'invalid' ? (
                        <>
                          <span>⚠️</span> End date cannot be before the start date.
                        </>
                      ) : (
                        <>
                          <span>ℹ️</span> This request covers{' '}
                          <span className="al-duration-value">
                            {duration} day{duration !== 1 ? 's' : ''}
                          </span>
                          .
                        </>
                      )}
                    </div>
                  )}
                </div>

                <div className="al-form-group">
                  <label className="al-label" htmlFor="reason">
                    Reason for Leave<span className="al-required">*</span>
                  </label>
                  <div className="al-textarea-wrap">
                    <textarea
                      id="reason"
                      className="al-textarea"
                      name="reason"
                      rows={4}
                      maxLength={300}
                      placeholder="Briefly describe the reason for your leave request…"
                      value={formData.reason}
                      onChange={handleChange}
                      required
                    />
                    <span className="al-char-count">{reasonLength}/300</span>
                  </div>
                </div>

                <div className="al-info-note">
                  <Info size={18} />
                  Your manager will review... 💡 Your manager will review this request. You'll be
                  notified once a decision has been made — check your dashboard for status updates.
                </div>
              </div>

              <div className="al-card-footer">
                <button
                  type="button"
                  className="al-cancel-btn"
                  onClick={() => navigate('/employee/dashboard')}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="al-submit-btn"
                  disabled={loading || duration === 'invalid'}
                >
                  {loading ? (
                    <>
                      <div className="al-spinner" />
                      Submitting…
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Submit Request
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </>
    </EmployeeLayout>
  );
}

export default ApplyLeave;
