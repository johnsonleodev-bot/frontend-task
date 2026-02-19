// ─── useFilters Hook ──────────────────────────────────────────────────────────

import { useState, useMemo } from 'react';

export const useFilters = (users) => {
  const [search, setSearch]         = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return users.filter((u) => {
      const matchSearch =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q);
      const matchRole   = roleFilter   === 'All' || u.role   === roleFilter;
      const matchStatus = statusFilter === 'All' || u.status === statusFilter;
      return matchSearch && matchRole && matchStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const resetFilters = () => { setSearch(''); setRoleFilter('All'); setStatusFilter('All'); };

  return { search, setSearch, roleFilter, setRoleFilter, statusFilter, setStatusFilter, filtered, resetFilters };
};
