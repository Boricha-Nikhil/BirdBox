import { EllipsisOutlined } from '@ant-design/icons'
import { Button, Dropdown } from 'antd'
import type { MenuProps } from 'antd'

export type RowActionItem = {
  key: string
  label: string
  danger?: boolean
  disabled?: boolean
  onClick: () => void
}

type RowActionButtonProps = {
  items: RowActionItem[]
  ariaLabel?: string
}

export function RowActionButton({
  items,
  ariaLabel = 'More actions',
}: RowActionButtonProps) {
  const menu: MenuProps = {
    items: items.map((it) => ({
      key: it.key,
      label: it.label,
      danger: it.danger,
      disabled: it.disabled,
    })),
    onClick: ({ key }) => {
      const action = items.find((it) => it.key === key)
      action?.onClick()
    },
  }

  return (
    <Dropdown menu={menu} trigger={['click']} placement="bottomRight">
      <Button
        size="small"
        icon={<EllipsisOutlined />}
        aria-label={ariaLabel}
        onMouseDown={(e) => e.preventDefault()}
        onClick={(e) => e.currentTarget.blur()}
        className="product-list-table__action-btn"
      />
    </Dropdown>
  )
}
