import React, { useRef, useCallback, forwardRef } from 'react';
import { FixedSizeList as List } from 'react-window';
import { useTable } from '../context/TableContext';
import { TableRow } from './TableRow';

const ROW_HEIGHT = 44;

const innerEl = forwardRef(({ children, ...rest }, ref) => (
  <div ref={ref} {...rest}>{children}</div>
));

export function VirtualTable({ height = 500 }) {
  const { paginatedData } = useTable();

  const Row = useCallback(({ index, style }) => {
    const row = paginatedData[index];
    if (!row) return null;
    return <TableRow row={row} style={style} />;
  }, [paginatedData]);

  // Compute total width for horizontal scroll
  const totalWidth = 80 + 70 + 160 + 220 + 130 + 120 + 120 + 110 + 110 + 70 + 90 + 90 + 90 + 110; // actions + all cols

  return (
    <div className="virtual-table-wrap" style={{ overflowX: 'auto' }}>
      <div style={{ minWidth: totalWidth }}>
        <List
          height={height}
          itemCount={paginatedData.length}
          itemSize={ROW_HEIGHT}
          width="100%"
          overscanCount={10}
          innerElementType={innerEl}
        >
          {Row}
        </List>
      </div>
    </div>
  );
}
