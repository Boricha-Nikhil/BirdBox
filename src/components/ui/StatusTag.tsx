import { Tag } from 'antd'
import type { ProductStatus } from '../../types/product'

type StatusTagProps = {
  status: ProductStatus
}

export function StatusTag({ status }: StatusTagProps) {
  return (
    <Tag
      color={status === 'Active' ? 'success' : 'default'}
      bordered
      className="product-list-table__status-tag"
    >
      {status}
    </Tag>
  )
}
