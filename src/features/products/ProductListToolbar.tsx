import {
  CheckOutlined,
  CustomerServiceOutlined,
  DownOutlined,
  FilterOutlined,
  PlusOutlined,
  SearchOutlined,
  SortAscendingOutlined,
} from '@ant-design/icons'
import { App, Button, Dropdown, Flex, Input, Space } from 'antd'
import type { MenuProps } from 'antd'
import { useState } from 'react'
import { selectIsAdmin } from '../../store/auth/authSlice'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  bulkDeleteProducts,
  bulkSetStatus,
  clearSelection,
  selectSearch,
  selectSelectedIds,
  setSearch,
} from '../../store/products/productsSlice'
import { AddProductModal } from './AddProductModal'
import { SuccessConfirmModal } from './SuccessConfirmModal'

export function ProductListToolbar() {
  const dispatch = useAppDispatch()
  const { message, modal } = App.useApp()
  const search = useAppSelector(selectSearch)
  const selectedIds = useAppSelector(selectSelectedIds)
  /** Admins moderate products; only vendors can add new ones. */
  const isAdmin = useAppSelector(selectIsAdmin)
  const [addOpen, setAddOpen] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)

  const selectedCount = selectedIds.length
  const hasSelection = selectedCount > 0

  const bulkMenu: MenuProps = {
    items: [
      { key: 'activate', label: `Mark ${selectedCount} as Active` },
      { key: 'deactivate', label: `Mark ${selectedCount} as Inactive` },
      { type: 'divider' },
      { key: 'clear', label: 'Clear Selection' },
      { type: 'divider' },
      {
        key: 'delete',
        label: `Delete ${selectedCount} ${selectedCount === 1 ? 'product' : 'products'}`,
        danger: true,
      },
    ],
    onClick: ({ key }) => {
      switch (key) {
        case 'activate':
          dispatch(bulkSetStatus({ ids: selectedIds, status: 'Active' }))
          message.success(`Marked ${selectedCount} as Active`)
          dispatch(clearSelection())
          break
        case 'deactivate':
          dispatch(bulkSetStatus({ ids: selectedIds, status: 'Inactive' }))
          message.success(`Marked ${selectedCount} as Inactive`)
          dispatch(clearSelection())
          break
        case 'clear':
          dispatch(clearSelection())
          break
        case 'delete':
          modal.confirm({
            title: `Delete ${selectedCount} ${selectedCount === 1 ? 'product' : 'products'}?`,
            content: 'This action can’t be undone.',
            okText: 'Delete',
            okButtonProps: { danger: true },
            onOk: () => {
              dispatch(bulkDeleteProducts(selectedIds))
              message.success(`${selectedCount} deleted`)
            },
          })
          break
      }
    },
  }

  return (
    <div className="product-list-page__toolbar">
      <Flex justify="space-between" align="center" wrap="wrap" gap={8}>
        <Space size={8} wrap>
          <Space.Compact>
            <Input
              placeholder="Search Product"
              prefix={<SearchOutlined />}
              value={search}
              onChange={(e) => dispatch(setSearch(e.target.value))}
              style={{ width: 240 }}
              allowClear
            />
            <Button icon={<FilterOutlined />} aria-label="Filter" />
          </Space.Compact>
          <Dropdown
            menu={bulkMenu}
            trigger={['click']}
            disabled={!hasSelection}
          >
            <Button icon={<CheckOutlined />} disabled={!hasSelection}>
              {hasSelection
                ? `Bulk Action (${selectedCount})`
                : 'Bulk Action'}
              <DownOutlined style={{ fontSize: 10, marginInlineStart: 4 }} />
            </Button>
          </Dropdown>
        </Space>
        <Space size={8} wrap>
          <Button icon={<SortAscendingOutlined />}>Sort</Button>
          <Button icon={<CustomerServiceOutlined />}>Support</Button>
          {!isAdmin && (
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setAddOpen(true)}
            >
              Add Product
            </Button>
          )}
        </Space>
      </Flex>

      {!isAdmin && (
        <>
          <AddProductModal
            open={addOpen}
            onClose={() => setAddOpen(false)}
            onSuccess={() => {
              setAddOpen(false)
              setSuccessOpen(true)
            }}
          />
          <SuccessConfirmModal
            open={successOpen}
            onClose={() => setSuccessOpen(false)}
            title="Product added Successfully"
            description="Your request has been completed"
          />
        </>
      )}
    </div>
  )
}
