import { DownOutlined, UpOutlined } from '@ant-design/icons'
import { Flex, Typography } from 'antd'
import { useState, type ReactNode } from 'react'

type FilterSectionProps = {
  title: string
  defaultOpen?: boolean
  children: ReactNode
}

export function FilterSection({
  title,
  defaultOpen = true,
  children,
}: FilterSectionProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="filter-section">
      <button
        type="button"
        className="filter-section__header"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <Flex justify="space-between" align="center">
          <Typography.Text strong style={{ fontSize: 14 }}>
            {title}
          </Typography.Text>
          {open ? (
            <UpOutlined style={{ fontSize: 11 }} />
          ) : (
            <DownOutlined style={{ fontSize: 11 }} />
          )}
        </Flex>
      </button>
      {open && <div className="filter-section__body">{children}</div>}
    </div>
  )
}
