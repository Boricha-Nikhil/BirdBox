import {
  AppstoreOutlined,
  CheckCircleOutlined,
  DollarOutlined,
  ShoppingCartOutlined,
} from '@ant-design/icons'
import { Col, Flex, Row, Typography } from 'antd'
import { Card } from '../../components/ui/Card'
import { StatCard } from '../../components/ui/StatCard'
import { useAppSelector } from '../../store/hooks'
import { selectAuthUser } from '../../store/auth/authSlice'
import { selectPlatformStats } from '../../store/dashboard/dashboardSelectors'
import { RecentOrdersList } from './RecentOrdersList'

const formatMoney = (n: number) =>
  `$${n.toLocaleString('en-US', { maximumFractionDigits: 0 })}`

export function VendorDashboard() {
  const user = useAppSelector(selectAuthUser)
  const stats = useAppSelector(selectPlatformStats)

  const firstName = (user?.name ?? 'there').split(' ')[0]

  return (
    <Flex vertical gap={20} style={{ padding: 24 }}>
      <div>
        <Typography.Title level={3} style={{ margin: 0, fontWeight: 600 }}>
          {`Welcome back, ${firstName}`}
        </Typography.Title>
        <Typography.Text type="secondary">
          Here’s how your store is performing today.
        </Typography.Text>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            icon={<AppstoreOutlined />}
            label="My Products"
            value={stats.totalProducts}
            meta={`${stats.activeProducts} active`}
            tone="primary"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            icon={<CheckCircleOutlined />}
            label="Active Listings"
            value={stats.activeProducts}
            meta={`${stats.inactiveProducts} inactive`}
            tone="success"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            icon={<ShoppingCartOutlined />}
            label="Orders Received"
            value={stats.totalOrders}
            meta={
              stats.totalOrders > 0
                ? `Avg ${formatMoney(stats.avgOrderValue)}`
                : 'No orders yet'
            }
            tone="info"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            icon={<DollarOutlined />}
            label="Total Sales"
            value={formatMoney(stats.revenue)}
            meta="All-time"
            tone="warning"
          />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={14}>
          <RecentOrdersList limit={5} />
        </Col>
        <Col xs={24} lg={10}>
          <Card padding="md">
            <Typography.Title
              level={5}
              style={{ margin: 0, marginBottom: 8, fontWeight: 600 }}
            >
              Quick tips
            </Typography.Title>
            <ul style={{ paddingInlineStart: 18, margin: 0, lineHeight: 1.8 }}>
              <li>
                Keep listings <strong>Active</strong> to receive new orders.
              </li>
              <li>
                Use <strong>Send Item</strong> to gift curated picks to clients.
              </li>
              <li>
                The <strong>Bulk Action</strong> button on Product List can
                activate or delete multiple rows at once.
              </li>
            </ul>
          </Card>
        </Col>
      </Row>
    </Flex>
  )
}
