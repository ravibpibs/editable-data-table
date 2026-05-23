import React, { useState } from 'react';
import { useTable } from '../context/TableContext';
import { COLUMNS } from '../utils/dataGenerator';
import { exportToCSV } from '../utils/csvExport';

export function Toolbar({ onToggleFilter, showFilter }) {
  const { processedData, rawData, edits, useVirtual, actions, unsavedCount } = useTable();
  const dirty = Object.keys(edits).length;

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <div className="toolbar-brand">
          <span className="brand-name">Editable Data Table</span>
        </div>
        <div className="toolbar-stats">
          <span className="stat-chip">
            <span className="stat-num">{rawData.length.toLocaleString()}</span> total
          </span>
          <span className="stat-chip stat-filtered">
            <span className="stat-num">{processedData.length.toLocaleString()}</span> shown
          </span>
          {dirty > 0 && (
            <span className="stat-chip stat-dirty">
              <span className="stat-num">{dirty}</span> unsaved
            </span>
          )}
        </div>
      </div>
      <div className="toolbar-right">
        <button className={`toolbar-btn ${showFilter ? 'active' : ''}`} onClick={onToggleFilter}>
          <span>⚙</span> Filters
        </button>
        <button className="toolbar-btn" onClick={actions.toggleMode}>
          {useVirtual ? '📄 Pagination' : '⚡ Virtual Scroll'}
        </button>
        <button className="toolbar-btn toolbar-btn-export" onClick={() => exportToCSV(processedData, COLUMNS, 'datagrid-export.csv')}>
          ↓ Export CSV
        </button>
      </div>
    </div>
  );
}
