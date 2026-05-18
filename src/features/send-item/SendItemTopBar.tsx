import { SearchOutlined, SortAscendingOutlined } from '@ant-design/icons'
import { Button, Flex, Input, Typography } from 'antd'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { selectSearch, setSearch } from '../../store/send-item/sendItemSlice'

export function SendItemTopBar() {
  const dispatch = useAppDispatch()
  const search = useAppSelector(selectSearch)

  return (
    <div className="send-item-page__topbar">
      <Flex justify="space-between" align="center" wrap="wrap" gap={12}>
        <Typography.Title level={4} style={{ margin: 0, fontWeight: 600 }}>
          Send Item
        </Typography.Title>
        <Flex align="center" gap={8} wrap="wrap">
          <Input
            placeholder="Search Items..."
            prefix={<SearchOutlined />}
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            allowClear
            style={{ width: 320 }}
          />
          <Button icon={<SortAscendingOutlined />}>Sort</Button>
        </Flex>
      </Flex>
    </div>
  )
}
