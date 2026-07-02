import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import AdminLayout from '../layouts/AdminLayout';
import '../pages/styles/AddEmployee.css';

function AddEmployee() {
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

  const checkEmailExists = async (email: string) => {
    const res = await api.post('/api/employees/check-email', { email });
    return res.data.exists;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const validatePhone = (phone: string) => {
    return /^[1-9]\d{9}$/.test(phone);
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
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
      const exists = await checkEmailExists(formData.email);
      if (exists) {
        setError('Email already exists');
        return;
      }
      await api.post('/api/employees', { ...formData, salary: Number(formData.salary) });
      setSuccess('Employee added successfully! Redirecting…');
      setTimeout(() => navigate('/employees'), 1600);
    } catch (error) {
      console.error(error);
      setError('Failed to add employee. Please check the details and try again.');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { label: 'Full Name', name: 'name', type: 'text', placeholder: 'e.g. Jane Smith', icon: '👤' },
    {
      label: 'Email Address',
      name: 'email',
      type: 'email',
      placeholder: 'e.g. jane@company.com',
      icon: '✉️',
    },
    {
      label: 'Phone Number',
      name: 'phone',
      type: 'integer',
      maxLength: 10,
      minLength: 10,
      pattern: '[6-9]{1}[0-9]{9}',
      inputMode: 'numeric',
      placeholder: 'e.g. +91 98765 43210',
      icon: '📞',
    },
    { label: 'Salary (₹)', name: 'salary', type: 'number', placeholder: 'e.g. 60000', icon: '💰' },
    { label: 'Joining Date', name: 'joining_date', type: 'date', placeholder: '', icon: '📅' },
  ];

  return (
    <AdminLayout>
      <>
        <div className="ae-root mt-5 ms-4">
          <div className="ae-header">
            <div className="ae-header-text">
              <h1>Add New Employee</h1>
              <p>Fill in the details below to register a new employee.</p>
            </div>
            <div>
              <Link to="/employees" className="ae-back-btn">
                ← Back
              </Link>
            </div>
          </div>

          {error && (
            <div className="ae-error" style={{ maxWidth: 820 }}>
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}
          {success && (
            <div className="ae-success" style={{ maxWidth: 820 }}>
              <span>✅</span>
              <span>{success}</span>
            </div>
          )}

          <div className="ae-card">
            <div className="ae-card-header">
              <div className="ae-card-header-icon">👤</div>
              <div>
                <h2>Employee Information</h2>
                <p>All fields marked with * are required</p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}
            >
              <div className="ae-card-body">
                <div className="ae-section-label">Employee Details</div>
                <div className="ae-form-grid">
                  {fields.slice(0, 3).map((f) => (
                    <div key={f.name} className="ae-form-group">
                      <label className="ae-label" htmlFor={f.name}>
                        {f.label}
                        <span className="ae-required">*</span>
                      </label>
                      <div className="ae-input-wrap">
                        <span className="ae-input-icon">{f.icon}</span>
                        <input
                          id={f.name}
                          className="ae-input"
                          type={f.type}
                          name={f.name}
                          placeholder={f.placeholder}
                          value={(formData as any)[f.name]}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  ))}

                  <div className="ae-form-group">
                    <label className="ae-label" htmlFor="department">
                      Department<span className="ae-required">*</span>
                    </label>
                    <div className="ae-input-wrap">
                      <span className="ae-input-icon">🏢</span>
                      <select
                        id="department"
                        className="ae-select"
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
                    </div>
                  </div>

                  <div className="ae-form-group">
                    <label className="ae-label" htmlFor="role">
                      Role<span className="ae-required">*</span>
                    </label>
                    <div className="ae-input-wrap">
                      <span className="ae-input-icon">💼</span>
                      <select
                        id="role"
                        className="ae-select"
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
                    </div>
                  </div>

                  {fields.slice(3).map((f) => (
                    <div key={f.name} className="ae-form-group">
                      <label className="ae-label" htmlFor={f.name}>
                        {f.label}
                        <span className="ae-required">*</span>
                      </label>
                      <div className="ae-input-wrap">
                        <span className="ae-input-icon">{f.icon}</span>
                        <input
                          id={f.name}
                          className="ae-input"
                          type={f.type}
                          name={f.name}
                          placeholder={f.placeholder}
                          value={(formData as any)[f.name]}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  ))}

                  <div className="ae-form-group">
                    <label className="ae-label">Status</label>
                    <div className="ae-status-group">
                      {['Active', 'Inactive'].map((s) => (
                        <label key={s} className="ae-status-option">
                          <input
                            type="radio"
                            name="status"
                            value={s}
                            checked={formData.status === s}
                            onChange={handleChange}
                          />
                          <span
                            className={`ae-status-label ${s === 'Active' ? 'active-opt' : 'inactive-opt'}`}
                          >
                            {s === 'Active' ? '✅' : '⏸️'} {s}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="ae-card-footer">
                <Link to="/employees" className="ae-cancel-btn">
                  Cancel
                </Link>
                <button type="submit" className="ae-submit-btn" disabled={loading}>
                  {loading ? (
                    <>
                      <div className="ae-spinner" />
                      Saving…
                    </>
                  ) : (
                    <>＋ Add Employee</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </>
    </AdminLayout>
  );
}

export default AddEmployee;
