import { Flex, Select, Typography } from 'antd'
import { useMemo } from 'react'
import { StatusFilterTabs } from '../../components/ui/StatusFilterTabs'
import type { StatusFilterTabItem } from '../../components/ui/StatusFilterTabs'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  selectFilter,
  selectStatusCounts,
  setFilter,
} from '../../store/products/productsSlice'

export function ProductListHeader() {
  const dispatch = useAppDispatch()
  const filter = useAppSelector(selectFilter)
  const counts = useAppSelector(selectStatusCounts)

  const tabs = useMemo<StatusFilterTabItem[]>(
    () => [
      { key: 'all', label: 'All', count: counts.all },
      { key: 'active', label: 'Active', count: counts.active },
      { key: 'inactive', label: 'Inactive', count: counts.inactive },
    ],
    [counts.all, counts.active, counts.inactive],
  )

  return (
    <div className="product-list-page__title">
      <Flex justify="space-between" align="center" wrap="wrap" gap={12}>
        <Typography.Title level={4} style={{ margin: 0, fontWeight: 600 }}>
          Product List
        </Typography.Title>
        <Select
          defaultValue="all"
          variant="outlined"
          style={{ minWidth: 148 }}
          options={[
            { value: 'all', label: 'All Categories' },
            { value: 'electronics', label: 'Electronics' },
            { value: 'apparel', label: 'Apparel' },
            { value: 'home', label: 'Home' },
            { value: 'beauty', label: 'Beauty' },
            { value: 'sports', label: 'Sports' },
          ]}
        />
      </Flex>

      <StatusFilterTabs
        value={filter}
        onChange={(key) => dispatch(setFilter(key))}
        tabs={tabs}
        style={{ marginTop: 14 }}
      />
    </div>
  )
}
