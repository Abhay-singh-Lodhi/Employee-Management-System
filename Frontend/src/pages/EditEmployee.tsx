import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from '../api/axios';
import AdminLayout from '../layouts/AdminLayout';
import '../pages/styles/EditEmployee.css';

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    role: '',
    salary: '',
    status: 'Active',
    joining_date: '',
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const departments = [
    'IT',
    'HR',
    'Finance',
    'Marketing',
    'Operations',
    'Engineering',
    'Sales',
    'Support',
  ];
  const roles = ['ADMIN', 'EMPLOYEE'];

  const validatePhone = (phone: string) => {
    return /^[1-9]\d{9}$/.test(phone);
  };
  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await api.get(`/api/employees/${id}`);
        setFormData(response.data);
      } catch (error) {
        console.error(error);
        setError('Failed to load employee details.');
      } finally {
        setFetching(false);
      }
    };
    fetchEmployee();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const atIndex = formData.email.indexOf('@');

      if (atIndex == -1) {
        setError('Invalid email');
        return;
      } else if (formData.email.substring(atIndex + 1, formData.email.length) !== 'company.com') {
        setError('Invalid domain');
        return;
      }
      if (!validatePhone(formData.phone)) {
        setError('Phone number must be 10 digits and start with 1-9.');
        return;
      }
      await api.put(`/api/employees/${id}`, { ...formData, salary: Number(formData.salary) });
      setSuccess('Employee updated successfully! Redirecting…');
      setTimeout(() => navigate('/employees'), 1600);
    } catch (error) {
      console.error(error);
      setError('Failed to update employee. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputFields = [
    {
      label: 'Full Name',
      name: 'name',
      type: 'text',
      placeholder: 'e.g. Jane Smith',
      icon: '👤',
      half: false,
    },
    {
      label: 'Email Address',
      name: 'email',
      type: 'email',
      placeholder: 'e.g. jane@company.com',
      icon: '✉️',
      half: false,
    },
    {
      label: 'Phone Number',
      name: 'phone',
      type: 'text',
      placeholder: 'e.g. +91 98765 43210',
      icon: '📞',
      half: true,
    },
    {
      label: 'Salary (₹)',
      name: 'salary',
      type: 'number',
      placeholder: 'e.g. 60000',
      icon: '💰',
      half: true,
    },
    {
      label: 'Joining Date',
      name: 'joining_date',
      type: 'date',
      placeholder: '',
      icon: '📅',
      half: true,
    },
  ];

  return (
    <AdminLayout>
      <>
        <div className="ee-root mt-4 ms-4">
          {/* Banners */}
          {error && (
            <div className="ee-error">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}
          {success && (
            <div className="ee-success">
              <span>✅</span>
              <span>{success}</span>
            </div>
          )}

          {/* Card */}
          <div className="ee-card">
            <div className="ee-card-header">
              <div className="ee-card-header-icon">✏️</div>
              <div>
                <h2>Edit Employee Information</h2>
                <p>All fields marked with * are required</p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="ee-card-body">
                {/* Personal Details */}
                <div className="ee-section-label">Personal Details</div>
                <div className="ee-form-grid">
                  {inputFields.slice(0, 3).map((f) => (
                    <div key={f.name} className={`ee-form-group ${!f.half ? 'ee-full' : ''}`}>
                      <label className="ee-label" htmlFor={f.name}>
                        {f.label}
                        <span className="ee-required">*</span>
                      </label>
                      <div className="ee-input-wrap">
                        <span className="ee-input-icon">{f.icon}</span>
                        {fetching ? (
                          <div className="ee-skeleton" />
                        ) : (
                          <input
                            id={f.name}
                            className="ee-input"
                            type={f.type}
                            name={f.name}
                            placeholder={f.placeholder}
                            value={(formData as any)[f.name]}
                            onChange={handleChange}
                            required
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Job Details */}
                <div className="ee-section-label">Job Details</div>
                <div className="ee-form-grid">
                  {/* Department */}
                  <div className="ee-form-group">
                    <label className="ee-label" htmlFor="department">
                      Department<span className="ee-required">*</span>
                    </label>
                    <div className="ee-input-wrap">
                      <span className="ee-input-icon">🏢</span>
                      {fetching ? (
                        <div className="ee-skeleton" />
                      ) : (
                        <select
                          id="department"
                          className="ee-select"
                          name="department"
                          value={formData.department}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select department</option>
                          {departments.map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>

                  {/* Role */}
                  <div className="ee-form-group">
                    <label className="ee-label" htmlFor="role">
                      Role<span className="ee-required">*</span>
                    </label>
                    <div className="ee-input-wrap">
                      <span className="ee-input-icon">💼</span>
                      {fetching ? (
                        <div className="ee-skeleton" />
                      ) : (
                        <select
                          id="role"
                          className="ee-select"
                          name="role"
                          value={formData.role}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select role</option>
                          {roles.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>

                  {/* Salary + Joining Date */}
                  {inputFields.slice(3).map((f) => (
                    <div key={f.name} className="ee-form-group">
                      <label className="ee-label" htmlFor={f.name}>
                        {f.label}
                        <span className="ee-required">*</span>
                      </label>
                      <div className="ee-input-wrap">
                        <span className="ee-input-icon">{f.icon}</span>
                        {fetching ? (
                          <div className="ee-skeleton" />
                        ) : (
                          <input
                            id={f.name}
                            className="ee-input"
                            type={f.type}
                            name={f.name}
                            placeholder={f.placeholder}
                            value={(formData as any)[f.name]}
                            onChange={handleChange}
                            required
                          />
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Status toggle */}
                  <div className="ee-form-group">
                    <label className="ee-label">Status</label>
                    {fetching ? (
                      <div className="ee-skeleton" />
                    ) : (
                      <div className="ee-status-group">
                        {['Active', 'Inactive'].map((s) => (
                          <label key={s} className="ee-status-option">
                            <input
                              type="radio"
                              name="status"
                              value={s}
                              checked={formData.status === s}
                              onChange={handleChange}
                            />
                            <span
                              className={`ee-status-label ${s === 'Active' ? 'active-opt' : 'inactive-opt'}`}
                            >
                              {s === 'Active' ? '✅' : '⏸️'} {s}
                            </span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="ee-card-footer">
                  <span className="ee-footer-note">Editing Employee #{id}</span>
                  <div className="ee-footer-btns">
                    <Link to="/employees" className="ee-cancel-btn">
                      Cancel
                    </Link>
                    <button type="submit" className="ee-submit-btn" disabled={loading || fetching}>
                      {loading ? (
                        <>
                          <div className="ee-spinner" /> Saving…
                        </>
                      ) : (
                        <>✓ Save Changes</>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Footer */}
            </form>
          </div>
        </div>
      </>
    </AdminLayout>
  );
}

export default EditEmployee;
