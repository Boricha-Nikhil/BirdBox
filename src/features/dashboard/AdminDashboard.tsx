import {
  AppstoreOutlined,
  DollarOutlined,
  ShoppingCartOutlined,
  TeamOutlined,
} from '@ant-design/icons'
import { Col, Flex, Row, Typography } from 'antd'
import { Card } from '../../components/ui/Card'
import { StatCard } from '../../components/ui/StatCard'
import { useAppSelector } from '../../store/hooks'
import {
  selectPlatformStats,
  selectVendorAggregates,
} from '../../store/dashboard/dashboardSelectors'
import { RecentOrdersList } from './RecentOrdersList'

const formatMoney = (n: number) =>
  `$${n.toLocaleString('en-US', { maximumFractionDigits: 0 })}`

export function AdminDashboard() {
  const stats = useAppSelector(selectPlatformStats)
  const vendors = useAppSelector(selectVendorAggregates).slice(0, 5)
  const maxCount = Math.max(1, ...vendors.map((v) => v.productCount))

  return (
    <Flex vertical gap={20} style={{ padding: 24 }}>
      <div>
        <Typography.Title level={3} style={{ margin: 0, fontWeight: 600 }}>
          Platform Overview
        </Typography.Title>
        <Typography.Text type="secondary">
          Activity across all vendors on BIRDBOX.
        </Typography.Text>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            icon={<TeamOutlined />}
            label="Total Vendors"
            value={stats.vendorCount}
            tone="primary"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            icon={<AppstoreOutlined />}
            label="Total Products"
            value={stats.totalProducts}
            meta={`${stats.activeProducts} active`}
            tone="info"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            icon={<ShoppingCartOutlined />}
            label="Total Orders"
            value={stats.totalOrders}
            meta={
              stats.totalOrders > 0
                ? `Avg ${formatMoney(stats.avgOrderValue)}`
                : 'No orders yet'
            }
            tone="success"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatCard
            icon={<DollarOutlined />}
            label="Platform Revenue"
            value={formatMoney(stats.revenue)}
            meta="All-time"
            tone="warning"
          />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={14}>
          <RecentOrdersList limit={6} title="Latest Orders" />
        </Col>
        <Col xs={24} lg={10}>
          <Card padding="md">
            <Typography.Title
              level={5}
              style={{ margin: 0, marginBottom: 12, fontWeight: 600 }}
            >
              Top Vendors
            </Typography.Title>
            {vendors.length === 0 ? (
              <Typography.Text type="secondary">
                No vendors yet.
              </Typography.Text>
            ) : (
              <Flex vertical gap={12}>
                {vendors.map((v) => {
                  const pct = (v.productCount / maxCount) * 100
                  return (
                    <div key={v.vendor}>
                      <Flex
                        justify="space-between"
                        align="center"
                        style={{ marginBottom: 4 }}
                      >
                        <Typography.Text strong style={{ fontSize: 13 }}>
                          {v.vendor}
                        </Typography.Text>
                        <Typography.Text
                          type="secondary"
                          style={{ fontSize: 12 }}
                        >
                          {`${v.productCount} products · ${v.orderCount} orders`}
                        </Typography.Text>
                      </Flex>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </Flex>
            )}
          </Card>
        </Col>
      </Row>
    </Flex>
  )
}
