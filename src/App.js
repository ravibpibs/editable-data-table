import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TableProvider, useTable } from './context/TableContext';
import { Toolbar } from './components/Toolbar';
import { FilterBar } from './components/FilterBar';
import { TableHeader } from './components/TableHeader';
import { VirtualTable } from './components/VirtualTable';
import { TableRow } from './components/TableRow';
import { Pagination } from './components/Pagination';
import './App.css';

function TableInner() {
  const { loading, paginatedData, useVirtual, edits } = useTable();
  const [showFilter, setShowFilter] = useState(false);
  const containerRef = useRef(null);
  const [tableHeight, setTableHeight] = useState(560);

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setTableHeight(Math.max(300, window.innerHeight - rect.top - 80));
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [showFilter]);

  // Warn on unsaved changes before leaving
  useEffect(() => {
    const handler = (e) => {
      if (Object.keys(edits).length > 0) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [edits]);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>Generating 10,000 rows…</p>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Toolbar onToggleFilter={() => setShowFilter(v => !v)} showFilter={showFilter} />
      {showFilter && <FilterBar />}
      <div className="table-container" ref={containerRef}>
        <div className="table-scroll-x">
          <TableHeader />
          {useVirtual ? (
            <VirtualTable height={tableHeight} />
          ) : (
            <div className="table-body-paginated">
              {paginatedData.map(row => <TableRow key={row.id} row={row} style={{}} />)}
            </div>
          )}
        </div>
      </div>
      {!useVirtual && <Pagination />}
      <div className="status-bar">
        <span>{useVirtual ? '⚡ Virtual scroll active' : '📄 Pagination mode'}</span>
        <span>Double-click any cell to edit · ✓ Save · ✕ Cancel · ↩ Undo</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <TableProvider>
      <TableInner />
    </TableProvider>
  );
}
