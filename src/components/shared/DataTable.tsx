import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Download,
  Inbox,
} from 'lucide-react';
import { Button, Checkbox, EmptyState, SearchInput, SkeletonLine } from '@/src/components/ui/Primitives';

export interface TableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right' | 'center';
  sortValue?: (row: T) => string | number;
  render: (row: T) => React.ReactNode;
  defaultHidden?: boolean;
  className?: string;
}

interface DataTableProps<T extends { id: string }> {
  data: T[];
  columns: TableColumn<T>[];
  searchPlaceholder?: string;
  searchFilter?: (row: T, query: string) => boolean;
  toolbarExtra?: React.ReactNode;
  selectable?: boolean;
  bulkActions?: (selectedIds: string[], clear: () => void) => React.ReactNode;
  onRowClick?: (row: T) => void;
  onExport?: (rows: T[]) => void;
  pageSize?: number;
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function DataTable<T extends { id: string }>({
  data,
  columns,
  searchPlaceholder = 'Search records...',
  searchFilter,
  toolbarExtra,
  selectable = false,
  bulkActions,
  onRowClick,
  onExport,
  pageSize = 8,
  loading = false,
  emptyTitle = 'No matching records',
  emptyDescription = 'Try adjusting your search query or filters.',
}: DataTableProps<T>) {
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [hiddenCols, setHiddenCols] = useState<string[]>(
    columns.filter((c) => c.defaultHidden).map((c) => c.key)
  );
  const [colMenuOpen, setColMenuOpen] = useState(false);

  const visibleCols = useMemo(
    () => columns.filter((c) => !hiddenCols.includes(c.key)),
    [columns, hiddenCols]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || !searchFilter) return data;
    return data.filter((row) => searchFilter(row, q));
  }, [data, query, searchFilter]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortValue) return filtered;
    return [...filtered].sort((a, b) => {
      const av = col.sortValue!(a);
      const bv = col.sortValue!(b);
      if (typeof av === 'number' && typeof bv === 'number') {
        return sortDir === 'asc' ? av - bv : bv - av;
      }
      return sortDir === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
  }, [filtered, sortKey, sortDir, columns]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageRows = useMemo(
    () => sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [sorted, currentPage, pageSize]
  );

  const allPageSelected =
    pageRows.length > 0 && pageRows.every((r) => selected.includes(r.id));

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const toggleAll = (checked: boolean) => {
    if (checked) {
      setSelected(Array.from(new Set([...selected, ...pageRows.map((r) => r.id)])));
    } else {
      const pageIds = new Set(pageRows.map((r) => r.id));
      setSelected(selected.filter((id) => !pageIds.has(id)));
    }
  };

  const toggleRow = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleCol = (key: string) => {
    setHiddenCols((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  return (
    <div className="bg-[#0C272A] border border-[#218688]/30 rounded-lg overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-4 py-3 border-b border-[#218688]/25">
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          {searchFilter && (
            <SearchInput
              value={query}
              onChange={(val) => {
                setQuery(val);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              className="w-full sm:w-64"
            />
          )}
          {toolbarExtra}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative">
            <Button
              size="sm"
              variant="ghost"
              leftIcon={<Columns3 className="h-3.5 w-3.5" />}
              onClick={() => setColMenuOpen((o) => !o)}
            >
              Columns
            </Button>
            {colMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setColMenuOpen(false)}
                />
                <div className="absolute right-0 mt-1.5 z-30 w-52 p-2 rounded-md bg-[#0A1216] border border-[#218688]/45 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.8)] space-y-1">
                  {columns.map((c) => (
                    <div key={c.key} className="px-2 py-1 rounded hover:bg-[#0C272A]">
                      <Checkbox
                        checked={!hiddenCols.includes(c.key)}
                        onChange={() => toggleCol(c.key)}
                        label={c.header}
                      />
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
          {onExport && (
            <Button
              size="sm"
              variant="secondary"
              leftIcon={<Download className="h-3.5 w-3.5" />}
              onClick={() => onExport(sorted)}
            >
              Export
            </Button>
          )}
        </div>
      </div>

      {/* Bulk actions bar */}
      {selectable && selected.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 bg-[#7BD7CA]/10 border-b border-[#7BD7CA]/30">
          <span className="text-xs font-medium text-[#7BD7CA] tabular-nums">
            {selected.length} selected
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {bulkActions?.(selected, () => setSelected([]))}
            <Button size="sm" variant="ghost" onClick={() => setSelected([])}>
              Clear
            </Button>
          </div>
        </div>
      )}

      {/* Table wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 z-10 bg-[#0A1216]/90 border-b border-[#218688]/25">
            <tr>
              {selectable && (
                <th className="w-10 px-4 py-2.5">
                  <Checkbox checked={allPageSelected} onChange={toggleAll} />
                </th>
              )}
              {visibleCols.map((col) => {
                const align =
                  col.align === 'right'
                    ? 'text-right'
                    : col.align === 'center'
                    ? 'text-center'
                    : 'text-left';
                const sortable = Boolean(col.sortValue);
                return (
                  <th
                    key={col.key}
                    className={`px-4 py-2.5 text-[11px] font-medium text-[#B6D0C7] tracking-wide whitespace-nowrap ${align}`}
                  >
                    {sortable ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(col.key)}
                        className={`inline-flex items-center gap-1 hover:text-[#F2F7F9] cursor-pointer ${
                          col.align === 'right' ? 'flex-row-reverse' : ''
                        }`}
                      >
                        <span>{col.header}</span>
                        {sortKey === col.key ? (
                          sortDir === 'asc' ? (
                            <ArrowUp className="h-3 w-3 text-[#7BD7CA]" />
                          ) : (
                            <ArrowDown className="h-3 w-3 text-[#7BD7CA]" />
                          )
                        ) : (
                          <ArrowUpDown className="h-3 w-3 opacity-45" />
                        )}
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#218688]/18">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  {selectable && (
                    <td className="px-4 py-3">
                      <SkeletonLine className="h-4 w-4" />
                    </td>
                  )}
                  {visibleCols.map((c) => (
                    <td key={c.key} className="px-4 py-3">
                      <SkeletonLine className="h-4 w-24" />
                    </td>
                  ))}
                </tr>
              ))
            ) : pageRows.length === 0 ? (
              <tr>
                <td colSpan={visibleCols.length + (selectable ? 1 : 0)} className="p-6">
                  <EmptyState
                    icon={<Inbox className="h-5 w-5" />}
                    title={emptyTitle}
                    description={emptyDescription}
                  />
                </td>
              </tr>
            ) : (
              pageRows.map((row) => {
                const isSel = selected.includes(row.id);
                return (
                  <tr
                    key={row.id}
                    onClick={() => onRowClick?.(row)}
                    className={`transition-surface ${
                      isSel ? 'bg-[#7BD7CA]/7' : 'hover:bg-[#103236]/80'
                    } ${onRowClick ? 'cursor-pointer' : ''}`}
                  >
                    {selectable && (
                      <td
                        className="px-4 py-2.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Checkbox
                          checked={isSel}
                          onChange={() => toggleRow(row.id)}
                        />
                      </td>
                    )}
                    {visibleCols.map((col) => {
                      const align =
                        col.align === 'right'
                          ? 'text-right'
                          : col.align === 'center'
                          ? 'text-center'
                          : 'text-left';
                      return (
                        <td
                          key={col.key}
                          className={`px-4 py-2.5 text-[13px] text-[#F2F7F9] whitespace-nowrap ${align} ${col.className || ''}`}
                        >
                          {col.render(row)}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-2.5 bg-[#0A1216]/60 border-t border-[#218688]/25 text-xs text-[#B6D0C7]">
        <div className="tabular-nums">
          {sorted.length === 0
            ? '0 records'
            : `Showing ${(currentPage - 1) * pageSize + 1}–${Math.min(
                currentPage * pageSize,
                sorted.length
              )} of ${sorted.length}`}
        </div>
        <div className="flex items-center gap-1.5">
          <Button
            size="sm"
            variant="ghost"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            leftIcon={<ChevronLeft className="h-3.5 w-3.5" />}
          >
            Prev
          </Button>
          <span className="px-2 tabular-nums text-[#F2F7F9]">
            {currentPage} / {totalPages}
          </span>
          <Button
            size="sm"
            variant="ghost"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            rightIcon={<ChevronRight className="h-3.5 w-3.5" />}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
