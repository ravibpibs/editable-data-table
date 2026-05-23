import React from 'react';
import { useTable } from '../context/TableContext';

export function Pagination() {
  const { page, totalPages, processedData, pageSize, actions } = useTable();

  const start = page * pageSize + 1;
  const end = Math.min((page + 1) * pageSize, processedData.length);

  const pages = [];
  const maxVisible = 7;
  if (totalPages <= maxVisible) {
    for (let i = 0; i < totalPages; i++) pages.push(i);
  } else {
    pages.push(0);
    if (page > 2) pages.push('...');
    for (let i = Math.max(1, page - 1); i <= Math.min(totalPages - 2, page + 1); i++) pages.push(i);
    if (page < totalPages - 3) pages.push('...');
    pages.push(totalPages - 1);
  }

  return (
    <div className="pagination">
      <span className="pagination-info">{start}–{end} of {processedData.length.toLocaleString()}</span>
      <div className="pagination-controls">
        <button disabled={page === 0} onClick={() => actions.setPage(0)} className="pg-btn">«</button>
        <button disabled={page === 0} onClick={() => actions.setPage(page - 1)} className="pg-btn">‹</button>
        {pages.map((p, i) =>
          p === '...'
            ? <span key={`el-${i}`} className="pg-ellipsis">…</span>
            : <button key={p} className={`pg-btn ${p === page ? 'pg-active' : ''}`} onClick={() => actions.setPage(p)}>{p + 1}</button>
        )}
        <button disabled={page >= totalPages - 1} onClick={() => actions.setPage(page + 1)} className="pg-btn">›</button>
        <button disabled={page >= totalPages - 1} onClick={() => actions.setPage(totalPages - 1)} className="pg-btn">»</button>
      </div>
    </div>
  );
}
