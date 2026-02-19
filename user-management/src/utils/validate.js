// src/utils/validate.js

export const ROLES = ["Admin", "Editor", "Viewer"];
export const STATUSES = ["Active", "Inactive", "Pending"];

export function validateUser(fields) {
  const errors = {};

  if (!fields.name || fields.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!fields.email || fields.email.trim() === "") {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!fields.role || !ROLES.includes(fields.role)) {
    errors.role = "Please select a valid role.";
  }

  if (!fields.status || !STATUSES.includes(fields.status)) {
    errors.status = "Please select a valid status.";
  }

  return errors;
}
