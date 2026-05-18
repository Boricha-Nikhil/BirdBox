import { Flex, Pagination, Select, Typography } from 'antd'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  selectFilteredTotal,
  selectPage,
  selectPageSize,
  setPage,
  setPageSize,
} from '../../store/products/productsSlice'

const PAGE_SIZE_OPTIONS = [
  { value: 8, label: '8 / page' },
  { value: 16, label: '16 / page' },
  { value: 32, label: '32 / page' },
]

export function ProductListPagination() {
  const dispatch = useAppDispatch()
  const page = useAppSelector(selectPage)
  const pageSize = useAppSelector(selectPageSize)
  const total = useAppSelector(selectFilteredTotal)

  return (
    <div className="product-list-page__pagination">
      <Flex justify="space-between" align="center" wrap="wrap" gap={12}>
        <Pagination
          size="small"
          current={page}
          total={total}
          pageSize={pageSize}
          showSizeChanger={false}
          onChange={(p) => dispatch(setPage(p))}
        />
        <Flex align="center" gap={10} wrap="wrap">
          <Typography.Text type="secondary">
            {`Total ${total} Product${total === 1 ? '' : 's'}`}
          </Typography.Text>
          <Select
            value={pageSize}
            onChange={(v) => dispatch(setPageSize(v))}
            style={{ width: 110 }}
            options={PAGE_SIZE_OPTIONS}
          />
        </Flex>
      </Flex>
    </div>
  )
}
