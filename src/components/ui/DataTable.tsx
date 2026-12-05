import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from '../icons/Icon'
import { Checkbox } from './Checkbox'

export interface Column<T> {
  key: string
  header: ReactNode
  cell: (row: T) => ReactNode
  align?: 'start' | 'end'
  width?: string
  /** Sortable columns show the sort indicator; the page owns the sort state. */
  sortable?: boolean
}

export interface SortState { key: string; dir: 'asc' | 'desc' }

/**
 * The one list table. Column config, optional row selection (checkbox column), sort indicator.
 * Density matches the original screens: 56px rows, 16px cell padding.
 */
export function DataTable<T>({ columns, rows, rowKey, caption, className, onRowClick, selection, sort, onSortChange }: {
  columns: Column<T>[]
  rows: T[]
  rowKey: (row: T) => string
  caption?: string
  className?: string
  onRowClick?: (row: T) => void
  /** Selected row keys and their setter. Renders a checkbox column. */
  selection?: { selected: string[]; onChange: (keys: string[]) => void; label?: string }
  sort?: SortState
  onSortChange?: (s: SortState) => void
}) {
  const keys = rows.map(rowKey)
  const allSelected = selection && keys.length > 0 && keys.every((k) => selection.selected.includes(k))
  const toggleAll = () => selection?.onChange(allSelected ? [] : keys)
  const toggleOne = (k: string) => {
    if (!selection) return
    selection.onChange(selection.selected.includes(k) ? selection.selected.filter((x) => x !== k) : [...selection.selected, k])
  }
  const onHeader = (c: Column<T>) => {
    if (!c.sortable || !onSortChange) return
    const dir = sort?.key === c.key && sort.dir === 'asc' ? 'desc' : 'asc'
    onSortChange({ key: c.key, dir })
  }
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full border-collapse text-start">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-line">
            {selection && (
              <th scope="col" className="w-12 px-4 py-3">
                <Checkbox checked={!!allSelected} onCheckedChange={toggleAll} label={selection.label ?? 'Select all'} hideLabel />
              </th>
            )}
            {columns.map((c) => {
              const active = sort?.key === c.key
              return (
                <th key={c.key} scope="col" style={{ width: c.width }} aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined} className={cn('px-4 py-3 text-overline font-medium uppercase text-tertiary', c.align === 'end' ? 'text-end' : 'text-start')}>
                  {c.sortable && onSortChange ? (
                    <button type="button" onClick={() => onHeader(c)} className="focus-ring inline-flex items-center gap-1 rounded-xs uppercase">
                      {c.header}
                      <Icon name={active ? (sort.dir === 'asc' ? 'arrowUp' : 'arrowDown') : 'sort'} size={12} className={active ? 'text-primary' : 'text-tertiary'} />
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const k = rowKey(row)
            const isSel = selection?.selected.includes(k)
            return (
              <tr key={k} aria-selected={selection ? !!isSel : undefined} onClick={onRowClick ? () => onRowClick(row) : undefined} className={cn('border-b border-line last:border-b-0', onRowClick && 'cursor-pointer hover:bg-subtle', isSel && 'bg-ff-brand-50')}>
                {selection && (
                  <td className="w-12 px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <Checkbox checked={!!isSel} onCheckedChange={() => toggleOne(k)} label={selection.label ?? 'Select row'} hideLabel />
                  </td>
                )}
                {columns.map((c) => (
                  <td key={c.key} className={cn('px-4 py-3 text-body-md text-primary', c.align === 'end' ? 'text-end' : 'text-start')}>
                    {c.cell(row)}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
