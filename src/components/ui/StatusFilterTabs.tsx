import { theme } from 'antd'
import type { CSSProperties } from 'react'
import type { ProductStatusFilter } from '../../types/product'

export type StatusFilterTabItem = {
  key: ProductStatusFilter
  label: string
  count: number
}

type StatusFilterTabsProps = {
  value: ProductStatusFilter
  onChange: (key: ProductStatusFilter) => void
  tabs: StatusFilterTabItem[]
  className?: string
  style?: CSSProperties
}

export function StatusFilterTabs({
  value,
  onChange,
  tabs,
  className,
  style,
}: StatusFilterTabsProps) {
  const { token } = theme.useToken()

  return (
    <div
      className={['status-filter-tabs', className].filter(Boolean).join(' ')}
      style={
        {
          ...style,
          '--sf-primary': token.colorPrimary,
          '--sf-border': token.colorBorderSecondary,
          '--sf-text': token.colorText,
          '--sf-surface': token.colorBgContainer,
          '--sf-badge-inactive-bg': token.colorFillTertiary,
          '--sf-badge-inactive-text': token.colorTextSecondary,
        } as CSSProperties
      }
      role="tablist"
    >
      {tabs.map((tab) => {
        const active = value === tab.key
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={active}
            id={`status-tab-${tab.key}`}
            className={
              active
                ? 'status-filter-tabs__seg status-filter-tabs__seg--active'
                : 'status-filter-tabs__seg'
            }
            onClick={() => onChange(tab.key)}
          >
            <span className="status-filter-tabs__label">{tab.label}</span>
            <span
              className={
                active
                  ? 'status-filter-tabs__badge status-filter-tabs__badge--active'
                  : 'status-filter-tabs__badge'
              }
            >
              {tab.count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
