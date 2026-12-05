import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface Column<T> {
  key: string
  header: ReactNode
  cell: (row: T) => ReactNode
  align?: 'start' | 'end'
  width?: string
}

export function Table<T>({ columns, rows, rowKey, caption, className, onRowClick }: {
  columns: Column<T>[]
  rows: T[]
  rowKey: (row: T) => string
  caption?: string
  className?: string
  onRowClick?: (row: T) => void
}) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full border-collapse text-start">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-line">
            {columns.map((c) => (
              <th key={c.key} scope="col" style={{ width: c.width }} className={cn('px-4 py-3 text-overline font-medium uppercase text-tertiary', c.align === 'end' ? 'text-end' : 'text-start')}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} onClick={onRowClick ? () => onRowClick(row) : undefined} className={cn('border-b border-line last:border-b-0', onRowClick && 'cursor-pointer hover:bg-subtle')}>
              {columns.map((c) => (
                <td key={c.key} className={cn('px-4 py-3 text-body-md text-primary', c.align === 'end' ? 'text-end' : 'text-start')}>
                  {c.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
