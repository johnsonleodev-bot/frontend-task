// ─── Toolbar Component ────────────────────────────────────────────────────────

import React from 'react';
import { ROLES, STATUSES } from '../utils/validators';

const Toolbar = ({ search, setSearch, roleFilter, setRoleFilter, statusFilter, setStatusFilter, onReset, onCreate }) => (
  <div className="toolbar">
    <div className="toolbar-filters">
      <div className="search-wrapper">
        <span className="search-icon">⌕</span>
        <input
          className="search-input"
          type="text"
          placeholder="Search by name or email…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className="btn-icon clear-btn" onClick={() => setSearch('')} aria-label="Clear">✕</button>
        )}
      </div>

      <select className="filter-select" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
        <option value="All">All Roles</option>
        {ROLES.map((r) => <option key={r}>{r}</option>)}
      </select>

      <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="All">All Statuses</option>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>

      {(search || roleFilter !== 'All' || statusFilter !== 'All') && (
        <button className="btn btn-ghost btn-sm" onClick={onReset}>Reset</button>
      )}
    </div>

    <button className="btn btn-primary" onClick={onCreate}>
      <span>+</span> Add User
    </button>
  </div>
);

export default Toolbar;
