// src/components/SearchFilter.jsx
import React from "react";
import { ROLES, STATUSES } from "../utils/validate";

export default function SearchFilter({ search, role, status, onChange, totalCount, filteredCount }) {
  const handleChange = (e) => onChange({ [e.target.name]: e.target.value });

  return (
    <div className="filters-bar">
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          name="search"
          placeholder="Search by name or email…"
          value={search}
          onChange={handleChange}
          className="search-input"
        />
        {search && (
          <button className="clear-btn" onClick={() => onChange({ search: "" })} aria-label="Clear search">✕</button>
        )}
      </div>

      <select name="role" value={role} onChange={handleChange} className="filter-select">
        <option value="">All Roles</option>
        {ROLES.map((r) => <option key={r}>{r}</option>)}
      </select>

      <select name="status" value={status} onChange={handleChange} className="filter-select">
        <option value="">All Statuses</option>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>

      <span className="result-count">
        {filteredCount === totalCount
          ? `${totalCount} users`
          : `${filteredCount} of ${totalCount} users`}
      </span>
    </div>
  );
}
