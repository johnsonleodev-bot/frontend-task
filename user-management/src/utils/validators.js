// ─── Validation Utilities ────────────────────────────────────────────────────

export const ROLES = ['Admin', 'Editor', 'Viewer'];
export const STATUSES = ['Active', 'Inactive', 'Pending'];

export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export const validateUser = ({ name, email, role, status }) => {
  const errors = {};
  if (!name || !name.trim())          errors.name   = 'Name is required';
  if (!email || !email.trim())        errors.email  = 'Email is required';
  else if (!isValidEmail(email))      errors.email  = 'Enter a valid email address';
  if (!role  || !ROLES.includes(role))    errors.role   = 'Select a valid role';
  if (!status || !STATUSES.includes(status)) errors.status = 'Select a valid status';
  return errors;
};
