import { Button, Flex, Slider, Typography } from 'antd'
import { Card } from '../../components/ui/Card'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  clearFilters,
  selectCategoryOptions,
  selectFilters,
  selectPriceBounds,
  selectVendorOptions,
  setPriceRange,
  toggleCategory,
  toggleVendor,
} from '../../store/send-item/sendItemSlice'
import { CheckboxList } from './CheckboxList'
import { FilterSection } from './FilterSection'

export function SendItemFilters() {
  const dispatch = useAppDispatch()
  const filters = useAppSelector(selectFilters)
  const categoryOptions = useAppSelector(selectCategoryOptions)
  const vendorOptions = useAppSelector(selectVendorOptions)
  const [priceMin, priceMax] = selectPriceBounds()

  return (
    <Card padding="md" className="send-item-filters">
      <Flex justify="space-between" align="center" style={{ marginBottom: 12 }}>
        <Typography.Text strong style={{ fontSize: 15 }}>
          Filters
        </Typography.Text>
        <Button size="small" onClick={() => dispatch(clearFilters())}>
          Clear All
        </Button>
      </Flex>

      <FilterSection title="Categories">
        <CheckboxList
          options={categoryOptions}
          selected={filters.categories}
          onToggle={(value) => dispatch(toggleCategory(value))}
          visibleCount={7}
        />
      </FilterSection>

      <FilterSection title="Price Range">
        <Slider
          range
          min={priceMin}
          max={priceMax}
          value={filters.price}
          onChange={(v) => dispatch(setPriceRange(v as [number, number]))}
        />
        <Flex justify="space-between" style={{ marginTop: 4 }}>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            {`$${filters.price[0]}`}
          </Typography.Text>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            {`$${filters.price[1].toLocaleString()}`}
          </Typography.Text>
        </Flex>
      </FilterSection>

      <FilterSection title="Vendors">
        <CheckboxList
          options={vendorOptions}
          selected={filters.vendors}
          onToggle={(value) => dispatch(toggleVendor(value))}
          visibleCount={7}
        />
      </FilterSection>
    </Card>
  )
}
