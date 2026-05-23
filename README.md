# DataGrid Pro — Advanced Editable Data Table

Name - Ravi Ranjan Jha
Email - rjha4743@gmail.com
Phone - 9971135107

A production-grade React data table supporting 10,000+ rows with inline editing, virtual scrolling, multi-column sorting, filtering, CSV export, and undo/redo — built with a clean industrial dark aesthetic.

---

## Setup Instructions

### Prerequisites
- Node.js 16+
- npm 8+

### Install & Run

```bash
npm install
npm start
```

Opens at `http://localhost:3000`.

### Production Build

```bash
npm run build
```

---

## Features

| Feature | Details |
|---|---|
| **Inline Editing** | Double-click any cell to edit. Text and numeric fields supported |
| **Row Actions** | ✓ Save · ✕ Cancel · ↩ Undo last save — per row |
| **Virtual Scroll** | `react-window` renders only visible rows (10,000+ perf) |
| **Pagination** | Toggle fallback — 100 rows/page with full navigation |
| **Multi-sort** | Click column headers; up to 3 simultaneous sort keys with priority badges |
| **Filtering** | Per-column text filters on all 13 columns; clear-all button |
| **CSV Export** | Exports currently filtered/sorted view |
| **Unsaved Guard** | `beforeunload` warning if edits are pending |
| **State via Context** | `useReducer`-based context — no external state library needed |

---

## Architecture & Decisions

### State Management
Used React Context + `useReducer` (no Redux). The reducer handles:
- `edits` — in-flight (unsaved) cell changes per row/field
- `savedEdits` — committed changes overlaid onto raw data
- `history` — timestamped batches for per-row undo
- `sortConfig` — multi-key sort array (up to 3)
- `filters` — per-column filter strings

### Performance
- **Virtual scrolling** (`react-window` `FixedSizeList`): only visible DOM nodes exist. Handles 10k rows at 60fps.
- **Memoization**: `useMemo` for filtered/sorted data derivation; `React.memo` on `TableRow` to prevent unnecessary re-renders.
- `overscanCount={10}` pre-renders buffer rows for smooth scroll.

### Editing Model
- Double-click → local input appears
- On blur/Enter: stores value in `edits[rowId][field]` (pending, amber highlight)
- Save row → moves edits to `savedEdits`, pushes to history stack
- Cancel row → discards edits
- Undo row → reverts `savedEdits` to previous values using timestamp-batched history

### Data Flow
```
generateData() → rawData
rawData + savedEdits → mergedData
mergedData + filters + sorts → processedData
processedData → paginatedData (virtual or paginated)
```

---

## Project Structure

```
src/
├── context/
│   └── TableContext.js     # All state, actions, derived data
├── components/
│   ├── Toolbar.js          # Header bar, stats, mode toggle, export
│   ├── FilterBar.js        # Per-column filter inputs
│   ├── TableHeader.js      # Sortable column headers
│   ├── VirtualTable.js     # react-window virtual list
│   ├── TableRow.js         # Memoized row
│   ├── EditableCell.js     # Double-click inline editor
│   ├── RowActions.js       # Save/cancel/undo buttons
│   └── Pagination.js       # Page navigation
├── utils/
│   ├── dataGenerator.js    # 10k row generator + COLUMNS config
│   └── csvExport.js        # CSV download utility
├── App.js                  # Root layout, height calculation
└── App.css                 # Full design system (CSS variables)
```

---

## Known Limitations

- **No backend persistence** — all data lives in memory; refresh resets everything
- **Date editing** — treated as plain text strings (no date picker)
- **Column resizing** — widths are fixed; no drag-to-resize
- **Cell-level undo** — undo operates at row-save granularity, not individual keystrokes
- **Large filter sets** — filtering 10k rows on every keystroke is synchronous; for 100k+ rows a debounced Web Worker approach would be needed

---

## Design

**Aesthetic**: Industrial dark terminal UI — IBM Plex Mono + Syne typefaces, cyan accent on near-black backgrounds, amber for pending edits, green for saved rows, red for destructive actions.
