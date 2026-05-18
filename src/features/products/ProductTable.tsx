import { Table } from 'antd'
import { Checkbox } from '../../components/ui/Checkbox'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  selectPaginatedProducts,
  selectSelectedIds,
  setSelectedIds,
} from '../../store/products/productsSlice'
import type { Product } from '../../types/product'
import { useProductColumns } from './useProductColumns'

export function ProductTable() {
  const dispatch = useAppDispatch()
  const rows = useAppSelector(selectPaginatedProducts)
  const selectedIds = useAppSelector(selectSelectedIds)
  const columns = useProductColumns()

  const toggleRow = (id: string, checked: boolean) => {
    const next = checked
      ? Array.from(new Set([...selectedIds, id]))
      : selectedIds.filter((x) => x !== id)
    dispatch(setSelectedIds(next))
  }

  return (
    <div className="product-list-page__rows">
      <Table<Product>
        rowKey="id"
        className="product-list-table"
        rowSelection={{
          type: 'checkbox',
          columnWidth: 44,
          selectedRowKeys: selectedIds,
          onChange: (keys) => dispatch(setSelectedIds(keys.map(String))),
          // Render our own checkbox component (no antd internals to fight).
          renderCell: (_checked, row) => (
            <Checkbox
              checked={selectedIds.includes(row.id)}
              onChange={(next) => toggleRow(row.id, next)}
              ariaLabel={`Select ${row.name}`}
            />
          ),
        }}
        columns={columns}
        dataSource={rows}
        pagination={false}
        showHeader={false}
        size="middle"
        locale={{ emptyText: 'No products found' }}
      />
    </div>
  )
}
