// ─── UserModal Component ──────────────────────────────────────────────────────
// Handles both Create and Edit functionality with client-side validation.

import React, { useState, useEffect } from 'react';
import { validateUser, ROLES, STATUSES } from '../utils/validators';

const UserModal = ({ user, onSave, onClose, isSaving }) => {
  const isEdit = Boolean(user?.id);

  const [form, setForm] = useState({
    name: '', email: '', role: 'Viewer', status: 'Active',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (user) setForm({ name: user.name, email: user.email, role: user.role, status: user.status });
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (touched[name]) {
      const errs = validateUser({ ...form, [name]: value });
      setErrors((p) => ({ ...p, [name]: errs[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((p) => ({ ...p, [name]: true }));
    const errs = validateUser(form);
    setErrors((p) => ({ ...p, [name]: errs[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validateUser(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setTouched({ name: true, email: true, role: true, status: true });
      return;
    }
    onSave(form);
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2>{isEdit ? 'Edit User' : 'Create User'}</h2>
          <button className="btn-icon" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <Field label="Full Name" error={errors.name}>
              <input name="name" value={form.name} onChange={handleChange} onBlur={handleBlur}
                placeholder="e.g. Jane Doe" className={errors.name ? 'error' : ''} />
            </Field>

            <Field label="Email Address" error={errors.email}>
              <input name="email" type="email" value={form.email} onChange={handleChange} onBlur={handleBlur}
                placeholder="e.g. jane@company.com" className={errors.email ? 'error' : ''} />
            </Field>

            <Field label="Role" error={errors.role}>
              <select name="role" value={form.role} onChange={handleChange} onBlur={handleBlur}
                className={errors.role ? 'error' : ''}>
                {ROLES.map((r) => <option key={r}>{r}</option>)}
              </select>
            </Field>

            <Field label="Status" error={errors.status}>
              <select name="status" value={form.status} onChange={handleChange} onBlur={handleBlur}
                className={errors.status ? 'error' : ''}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose} disabled={isSaving}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={isSaving}>
              {isSaving ? <span className="spinner" /> : isEdit ? 'Save Changes' : 'Create User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Field = ({ label, error, children }) => (
  <div className="field">
    <label>{label}</label>
    {children}
    {error && <span className="field-error">{error}</span>}
  </div>
);

export default UserModal;
