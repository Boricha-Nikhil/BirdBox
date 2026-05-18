import { Empty, Flex, Table, Tag, Typography } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { SafeImage } from '../components/ui/SafeImage'
import { useAppSelector } from '../store/hooks'
import {
  selectAllOrders,
  type Order,
  type OrderStatus,
} from '../store/orders/ordersSlice'

const STATUS_COLOR: Record<OrderStatus, string> = {
  Pending: 'default',
  Confirmed: 'processing',
  Shipped: 'warning',
  Delivered: 'success',
}

function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function OrderListPage() {
  const orders = useAppSelector(selectAllOrders)

  const columns: ColumnsType<Order> = [
    {
      title: 'Order',
      dataIndex: 'id',
      width: 240,
      render: (id: string, order) => (
        <Flex align="center" gap={12}>
          <SafeImage
            src={order.productImage}
            alt={order.productName}
            width={44}
            height={44}
            style={{ borderRadius: 6, flexShrink: 0, objectFit: 'cover' }}
          />
          <Flex vertical gap={2} style={{ minWidth: 0 }}>
            <Typography.Text strong ellipsis>
              {order.productName}
            </Typography.Text>
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              {id}
            </Typography.Text>
          </Flex>
        </Flex>
      ),
    },
    {
      title: 'Variant',
      width: 140,
      render: (_, order) => (
        <Flex vertical gap={2}>
          <Typography.Text style={{ fontSize: 13 }}>
            {`Color: ${order.color || '—'}`}
          </Typography.Text>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            {`Size: ${order.size || '—'}`}
          </Typography.Text>
        </Flex>
      ),
    },
    {
      title: 'Recipient',
      width: 200,
      render: (_, order) =>
        order.sendAsGift && order.recipient ? (
          <Flex vertical gap={2}>
            <Typography.Text strong style={{ fontSize: 13 }}>
              {order.recipient.name}
            </Typography.Text>
            <Typography.Text type="secondary" style={{ fontSize: 12 }} ellipsis>
              {order.recipient.email}
            </Typography.Text>
          </Flex>
        ) : (
          <Typography.Text type="secondary">— Self</Typography.Text>
        ),
    },
    {
      title: 'Ship To',
      render: (_, order) => (
        <Typography.Text style={{ fontSize: 13 }}>
          {[order.address.city, order.address.state, order.address.country]
            .filter(Boolean)
            .join(', ')}
        </Typography.Text>
      ),
    },
    {
      title: 'Total',
      dataIndex: 'productPrice',
      width: 100,
      align: 'right',
      render: (price: number) => (
        <Typography.Text strong>{`$${price}`}</Typography.Text>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      width: 120,
      align: 'center',
      render: (status: OrderStatus) => (
        <Tag color={STATUS_COLOR[status]} style={{ borderRadius: 999 }}>
          {status}
        </Tag>
      ),
    },
    {
      title: 'Placed',
      dataIndex: 'createdAt',
      width: 170,
      render: (iso: string) => (
        <Typography.Text type="secondary" style={{ fontSize: 12 }}>
          {formatDate(iso)}
        </Typography.Text>
      ),
    },
  ]

  return (
    <div className="order-list-page">
      <div className="order-list-page__title">
        <Flex justify="space-between" align="center" wrap="wrap" gap={12}>
          <Typography.Title level={4} style={{ margin: 0, fontWeight: 600 }}>
            Order List
          </Typography.Title>
          <Typography.Text type="secondary">
            {`Total ${orders.length} Order${orders.length === 1 ? '' : 's'}`}
          </Typography.Text>
        </Flex>
      </div>

      <div className="order-list-page__card">
        {orders.length === 0 ? (
          <div style={{ padding: '60px 24px' }}>
            <Empty description="No orders yet. Send an item from the Send Item page to create one." />
          </div>
        ) : (
          <Table<Order>
            rowKey="id"
            columns={columns}
            dataSource={orders}
            pagination={{ pageSize: 10, showSizeChanger: false }}
            scroll={{ x: 'max-content' }}
          />
        )}
      </div>
    </div>
  )
}
