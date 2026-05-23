import React from 'react';
import { useTable } from '../context/TableContext';

export function RowActions({ rowId }) {
  const { actions, hasRowEdits, hasSavedEdits, canUndo } = useTable();
  const dirty = hasRowEdits(rowId);
  const saved = hasSavedEdits(rowId);
  const undoable = canUndo(rowId);

  if (!dirty && !undoable) return <div className="row-actions-placeholder" />;

  return (
    <div className="row-actions">
      {dirty && (
        <>
          <button className="btn-action btn-save" onClick={() => actions.saveRow(rowId)} title="Save changes">
            ✓
          </button>
          <button className="btn-action btn-cancel" onClick={() => actions.cancelRow(rowId)} title="Cancel changes">
            ✕
          </button>
        </>
      )}
      {undoable && !dirty && (
        <button className="btn-action btn-undo" onClick={() => actions.undoRow(rowId)} title="Undo last save">
          ↩
        </button>
      )}
    </div>
  );
}
