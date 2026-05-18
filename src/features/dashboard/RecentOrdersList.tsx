import { Empty, Flex, Tag, Typography } from 'antd'
import { Card } from '../../components/ui/Card'
import { SafeImage } from '../../components/ui/SafeImage'
import { useAppSelector } from '../../store/hooks'
import { selectAllOrders } from '../../store/orders/ordersSlice'

const STATUS_COLOR: Record<string, string> = {
  Pending: 'default',
  Confirmed: 'processing',
  Shipped: 'warning',
  Delivered: 'success',
}

type RecentOrdersListProps = {
  limit?: number
  title?: string
  showRecipient?: boolean
}

export function RecentOrdersList({
  limit = 5,
  title = 'Recent Orders',
  showRecipient = true,
}: RecentOrdersListProps) {
  const orders = useAppSelector(selectAllOrders).slice(0, limit)

  return (
    <Card padding="md">
      <Flex justify="space-between" align="center" style={{ marginBottom: 12 }}>
        <Typography.Title level={5} style={{ margin: 0, fontWeight: 600 }}>
          {title}
        </Typography.Title>
        {orders.length > 0 && (
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            Latest {orders.length}
          </Typography.Text>
        )}
      </Flex>

      {orders.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No orders yet"
          style={{ margin: '12px 0' }}
        />
      ) : (
        <Flex vertical gap={10}>
          {orders.map((o) => (
            <div key={o.id} className="recent-order-row">
              <Flex align="center" gap={12} style={{ minWidth: 0 }}>
                <SafeImage
                  src={o.productImage}
                  alt={o.productName}
                  width={40}
                  height={40}
                  style={{ borderRadius: 6, flexShrink: 0, objectFit: 'cover' }}
                />
                <Flex vertical gap={2} style={{ minWidth: 0 }}>
                  <Typography.Text strong ellipsis style={{ fontSize: 13 }}>
                    {o.productName}
                  </Typography.Text>
                  <Typography.Text type="secondary" style={{ fontSize: 12 }} ellipsis>
                    {showRecipient && o.sendAsGift && o.recipient
                      ? `For ${o.recipient.name}`
                      : `${o.color} · Size ${o.size}`}
                  </Typography.Text>
                </Flex>
              </Flex>
              <Flex align="center" gap={10}>
                <Typography.Text strong style={{ fontSize: 13 }}>
                  {`$${o.productPrice}`}
                </Typography.Text>
                <Tag
                  color={STATUS_COLOR[o.status] ?? 'default'}
                  style={{ borderRadius: 999 }}
                >
                  {o.status}
                </Tag>
              </Flex>
            </div>
          ))}
        </Flex>
      )}
    </Card>
  )
}
