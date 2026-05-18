import { App } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { useMemo } from 'react'
import { ProductIdCell } from '../../components/ui/ProductIdCell'
import { ProductInfoCell } from '../../components/ui/ProductInfoCell'
import {
  RowActionButton,
  type RowActionItem,
} from '../../components/ui/RowActionButton'
import { StatusTag } from '../../components/ui/StatusTag'
import { useAppDispatch } from '../../store/hooks'
import {
  deleteProduct,
  toggleProductStatus,
} from '../../store/products/productsSlice'
import type { Product } from '../../types/product'

/**
 * Column config for the Product List table. Lives in a hook so the row-
 * level actions (Activate/Deactivate, Delete) can dispatch Redux actions
 * and show confirmation dialogs.
 */
export function useProductColumns(): ColumnsType<Product> {
  const dispatch = useAppDispatch()
  const { modal, message } = App.useApp()

  return useMemo(
    () => [
      {
        key: 'name',
        dataIndex: 'name',
        width: '40%',
        className: 'product-list-table__col-name',
        render: (_value, row) => (
          <ProductInfoCell name={row.name} price={row.price} />
        ),
      },
      {
        key: 'productCode',
        dataIndex: 'productCode',
        width: '40%',
        render: (code: string) => <ProductIdCell productCode={code} />,
      },
      {
        key: 'status',
        dataIndex: 'status',
        width: '10%',
        align: 'center',
        render: (status: Product['status']) => <StatusTag status={status} />,
      },
      {
        key: 'actions',
        width: '10%',
        align: 'center',
        render: (_, row) => {
          const items: RowActionItem[] = [
            {
              key: 'toggle-status',
              label:
                row.status === 'Active' ? 'Mark as Inactive' : 'Mark as Active',
              onClick: () => {
                dispatch(toggleProductStatus(row.id))
                message.success(
                  row.status === 'Active'
                    ? `${row.name} marked as Inactive`
                    : `${row.name} marked as Active`,
                )
              },
            },
            {
              key: 'delete',
              label: 'Delete',
              danger: true,
              onClick: () => {
                modal.confirm({
                  title: 'Delete this product?',
                  content: `“${row.name}” will be permanently removed from the list.`,
                  okText: 'Delete',
                  okButtonProps: { danger: true },
                  cancelText: 'Cancel',
                  onOk: () => {
                    dispatch(deleteProduct(row.id))
                    message.success(`${row.name} deleted`)
                  },
                })
              },
            },
          ]
          return <RowActionButton items={items} />
        },
      },
    ],
    [dispatch, message, modal],
  )
}
