import React, { memo } from 'react';
import { useTable } from '../context/TableContext';
import { EditableCell } from './EditableCell';
import { RowActions } from './RowActions';
import { COLUMNS } from '../utils/dataGenerator';

export const TableRow = memo(function TableRow({ row, style }) {
  const { hasRowEdits, hasSavedEdits, savedEdits } = useTable();
  const dirty = hasRowEdits(row.id);
  const saved = hasSavedEdits(row.id);

  return (
    <div
      className={`table-row ${dirty ? 'row-dirty' : ''} ${saved && !dirty ? 'row-saved' : ''}`}
      style={style}
    >
      <div className="td td-actions">
        <RowActions rowId={row.id} />
      </div>
      {COLUMNS.map(col => {
        const displayVal = row[col.key];
        return (
          <div
            key={col.key}
            className="td"
            style={{ width: col.width, minWidth: col.width }}
          >
            <EditableCell
              rowId={row.id}
              column={col}
              displayValue={displayVal}
            />
          </div>
        );
      })}
    </div>
  );
});
