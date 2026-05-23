import React from 'react';
import { useTable } from '../context/TableContext';
import { COLUMNS } from '../utils/dataGenerator';

export function FilterBar() {
  const { filters, actions } = useTable();
  const hasFilters = Object.values(filters).some(v => v);

  return (
    <div className="filter-bar">
      <div className="filter-inputs">
        {COLUMNS.filter(c => c.key !== 'id').map(col => (
          <div key={col.key} className="filter-group">
            <label className="filter-label">{col.label}</label>
            <input
              className="filter-input"
              type="text"
              placeholder={`Filter…`}
              value={filters[col.key] || ''}
              onChange={e => actions.setFilter(col.key, e.target.value)}
            />
          </div>
        ))}
      </div>
      {hasFilters && (
        <button className="btn-clear-filters" onClick={actions.clearFilters}>
          Clear All Filters
        </button>
      )}
    </div>
  );
}
