import React, { createContext, useContext, useReducer, useCallback, useMemo, useEffect } from 'react';
import { generateData, COLUMNS } from '../utils/dataGenerator';

const TableContext = createContext(null);

const PAGE_SIZE = 100;

const initialState = {
  rawData: [],
  edits: {},       
  savedEdits: {},  
  history: [],     
  sortConfig: [],  
  filters: {},     
  page: 0,
  pageSize: PAGE_SIZE,
  useVirtual: true,
  loading: true,
  unsavedCount: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD_DATA':
      return { ...state, rawData: action.payload, loading: false };

    case 'SET_CELL_EDIT': {
      const { id, field, value } = action.payload;
      const rowEdits = { ...(state.edits[id] || {}) };
      rowEdits[field] = value;
      const edits = { ...state.edits, [id]: rowEdits };
      return { ...state, edits };
    }

    case 'SAVE_ROW': {
      const { id } = action.payload;
      if (!state.edits[id]) return state;
      const rowEdits = state.edits[id];
     
      const row = state.rawData.find(r => r.id === id);
      const histEntries = Object.entries(rowEdits).map(([field, newValue]) => ({
        rowId: id, field,
        oldValue: (state.savedEdits[id]?.[field] ?? row?.[field]),
        newValue,
        timestamp: Date.now(),
      }));
      const savedEdits = {
        ...state.savedEdits,
        [id]: { ...(state.savedEdits[id] || {}), ...rowEdits },
      };
      const edits = { ...state.edits };
      delete edits[id];
      return {
        ...state,
        edits,
        savedEdits,
        history: [...state.history, ...histEntries],
        unsavedCount: Object.keys(edits).length,
      };
    }

    case 'CANCEL_ROW': {
      const { id } = action.payload;
      const edits = { ...state.edits };
      delete edits[id];
      return { ...state, edits, unsavedCount: Object.keys(edits).length };
    }

    case 'UNDO_ROW': {
      const { id } = action.payload;
    
      const rowHistory = state.history.filter(h => h.rowId === id);
      if (!rowHistory.length) return state;
     
      const lastTimestamp = Math.max(...rowHistory.map(h => h.timestamp));
      const batch = rowHistory.filter(h => h.timestamp === lastTimestamp);
      const savedEdits = { ...state.savedEdits };
      const savedRow = { ...(savedEdits[id] || {}) };
      batch.forEach(({ field, oldValue }) => {
        if (oldValue === undefined) delete savedRow[field];
        else savedRow[field] = oldValue;
      });
      if (Object.keys(savedRow).length === 0) delete savedEdits[id];
      else savedEdits[id] = savedRow;
      const newHistory = state.history.filter(h => !(h.rowId === id && h.timestamp === lastTimestamp));
      return { ...state, savedEdits, history: newHistory };
    }

    case 'SET_SORT': {
      const { key } = action.payload;
      const existing = state.sortConfig.find(s => s.key === key);
      let newSort;
      if (!existing) {
        newSort = [{ key, dir: 'asc' }, ...state.sortConfig.filter(s => s.key !== key)].slice(0, 3);
      } else if (existing.dir === 'asc') {
        newSort = state.sortConfig.map(s => s.key === key ? { ...s, dir: 'desc' } : s);
      } else {
        newSort = state.sortConfig.filter(s => s.key !== key);
      }
      return { ...state, sortConfig: newSort, page: 0 };
    }

    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, [action.payload.key]: action.payload.value }, page: 0 };

    case 'CLEAR_FILTERS':
      return { ...state, filters: {}, page: 0 };

    case 'SET_PAGE':
      return { ...state, page: action.payload };

    case 'TOGGLE_MODE':
      return { ...state, useVirtual: !state.useVirtual, page: 0 };

    default:
      return state;
  }
}

function getRowValue(row, savedEdits, field) {
  return savedEdits[row.id]?.[field] !== undefined ? savedEdits[row.id][field] : row[field];
}

export function TableProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    setTimeout(() => {
      const data = generateData(10000);
      dispatch({ type: 'LOAD_DATA', payload: data });
    }, 50);
  }, []);

 
  const mergedData = useMemo(() => {
    if (!state.rawData.length) return [];
    return state.rawData.map(row => {
      if (!state.savedEdits[row.id]) return row;
      return { ...row, ...state.savedEdits[row.id] };
    });
  }, [state.rawData, state.savedEdits]);


  const processedData = useMemo(() => {
    let data = mergedData;


    Object.entries(state.filters).forEach(([key, val]) => {
      if (!val) return;
      const lower = val.toLowerCase();
      data = data.filter(row => {
        const v = row[key];
        if (v === null || v === undefined) return false;
        return String(v).toLowerCase().includes(lower);
      });
    });


    if (state.sortConfig.length > 0) {
      data = [...data].sort((a, b) => {
        for (const { key, dir } of state.sortConfig) {
          const av = a[key], bv = b[key];
          let cmp = 0;
          if (typeof av === 'number' && typeof bv === 'number') cmp = av - bv;
          else cmp = String(av).localeCompare(String(bv));
          if (cmp !== 0) return dir === 'asc' ? cmp : -cmp;
        }
        return 0;
      });
    }

    return data;
  }, [mergedData, state.filters, state.sortConfig]);

  const paginatedData = useMemo(() => {
    if (state.useVirtual) return processedData;
    const start = state.page * state.pageSize;
    return processedData.slice(start, start + state.pageSize);
  }, [processedData, state.page, state.pageSize, state.useVirtual]);

  const totalPages = useMemo(() => Math.ceil(processedData.length / state.pageSize), [processedData.length, state.pageSize]);

  const actions = useMemo(() => ({
    setCellEdit: (id, field, value) => dispatch({ type: 'SET_CELL_EDIT', payload: { id, field, value } }),
    saveRow: (id) => dispatch({ type: 'SAVE_ROW', payload: { id } }),
    cancelRow: (id) => dispatch({ type: 'CANCEL_ROW', payload: { id } }),
    undoRow: (id) => dispatch({ type: 'UNDO_ROW', payload: { id } }),
    setSort: (key) => dispatch({ type: 'SET_SORT', payload: { key } }),
    setFilter: (key, value) => dispatch({ type: 'SET_FILTER', payload: { key, value } }),
    clearFilters: () => dispatch({ type: 'CLEAR_FILTERS' }),
    setPage: (p) => dispatch({ type: 'SET_PAGE', payload: p }),
    toggleMode: () => dispatch({ type: 'TOGGLE_MODE' }),
  }), []);

  const value = {
    ...state,
    mergedData,
    processedData,
    paginatedData,
    totalPages,
    actions,
    getRowEdit: useCallback((id, field) => state.edits[id]?.[field], [state.edits]),
    hasRowEdits: useCallback((id) => !!state.edits[id] && Object.keys(state.edits[id]).length > 0, [state.edits]),
    hasSavedEdits: useCallback((id) => !!state.savedEdits[id], [state.savedEdits]),
    canUndo: useCallback((id) => state.history.some(h => h.rowId === id), [state.history]),
  };

  return <TableContext.Provider value={value}>{children}</TableContext.Provider>;
}

export function useTable() {
  const ctx = useContext(TableContext);
  if (!ctx) throw new Error('useTable must be used within TableProvider');
  return ctx;
}
