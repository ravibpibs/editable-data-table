import React from 'react';
import { useTable } from '../context/TableContext';
import { COLUMNS } from '../utils/dataGenerator';

export function TableHeader() {
  const { sortConfig, actions } = useTable();

  const getSortInfo = (key) => sortConfig.find(s => s.key === key);
  const getSortIndex = (key) => sortConfig.findIndex(s => s.key === key);

  return (
    <div className="table-header">
      <div className="th th-actions" />
      {COLUMNS.map(col => {
        const sort = getSortInfo(col.key);
        const idx = getSortIndex(col.key);
        return (
          <div
            key={col.key}
            className={`th ${col.sortable ? 'th-sortable' : ''} ${sort ? 'th-sorted' : ''}`}
            style={{ width: col.width, minWidth: col.width }}
            onClick={() => col.sortable && actions.setSort(col.key)}
          >
            <span className="th-label">{col.label}</span>
            {sort && (
              <span className="th-sort-indicator">
                {sort.dir === 'asc' ? '↑' : '↓'}
                {sortConfig.length > 1 && <sup>{idx + 1}</sup>}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
