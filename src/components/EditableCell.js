import React, { useState, useRef, useEffect } from 'react';
import { useTable } from '../context/TableContext';

export function EditableCell({ rowId, column, displayValue }) {
  const { edits, actions } = useTable();
  const [editing, setEditing] = useState(false);
  const inputRef = useRef(null);

  const pendingValue = edits[rowId]?.[column.key];
  const hasPending = pendingValue !== undefined;
  const showValue = hasPending ? pendingValue : displayValue;

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  if (!column.editable) {
    return <span className="cell-value cell-readonly">{displayValue}</span>;
  }

  if (editing) {
    return (
      <input
        ref={inputRef}
        className="cell-input"
        type={column.type === 'number' ? 'number' : 'text'}
        defaultValue={showValue}
        onBlur={(e) => {
          const val = column.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value;
          actions.setCellEdit(rowId, column.key, val);
          setEditing(false);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.target.blur();
          if (e.key === 'Escape') { setEditing(false); }
        }}
      />
    );
  }

  return (
    <span
      className={`cell-value ${hasPending ? 'cell-pending' : ''}`}
      onDoubleClick={() => setEditing(true)}
      title="Double-click to edit"
    >
      {column.type === 'number' && column.key === 'salary'
        ? `$${Number(showValue).toLocaleString()}`
        : showValue}
      {!hasPending && <span className="cell-edit-hint">✎</span>}
    </span>
  );
}
