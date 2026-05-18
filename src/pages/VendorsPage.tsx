import { Flex, Table, Tag, Typography } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { useAppSelector } from '../store/hooks'
import {
  selectVendorAggregates,
  type VendorAggregate,
} from '../store/dashboard/dashboardSelectors'

const formatMoney = (n: number) =>
  `$${n.toLocaleString('en-US', { maximumFractionDigits: 0 })}`

export function VendorsPage() {
  const vendors = useAppSelector(selectVendorAggregates)

  const columns: ColumnsType<VendorAggregate> = [
    {
      title: 'Vendor',
      dataIndex: 'vendor',
      render: (v: string) => (
        <Typography.Text strong style={{ fontSize: 14 }}>
          {v}
        </Typography.Text>
      ),
    },
    {
      title: 'Products',
      dataIndex: 'productCount',
      width: 130,
      align: 'right',
    },
    {
      title: 'Active',
      dataIndex: 'activeCount',
      width: 120,
      align: 'right',
      render: (n: number, row) => (
        <Tag color={n > 0 ? 'success' : 'default'} style={{ borderRadius: 999 }}>
          {`${n}/${row.productCount}`}
        </Tag>
      ),
    },
    {
      title: 'Orders',
      dataIndex: 'orderCount',
      width: 120,
      align: 'right',
    },
    {
      title: 'Revenue',
      dataIndex: 'revenue',
      width: 140,
      align: 'right',
      render: (n: number) => (
        <Typography.Text strong>{formatMoney(n)}</Typography.Text>
      ),
    },
  ]

  return (
    <div className="vendors-page">
      <div className="vendors-page__title">
        <Flex justify="space-between" align="center" wrap="wrap" gap={12}>
          <div>
            <Typography.Title level={4} style={{ margin: 0, fontWeight: 600 }}>
              Vendors
            </Typography.Title>
            <Typography.Text type="secondary">
              All sellers on the BIRDBOX platform.
            </Typography.Text>
          </div>
          <Typography.Text type="secondary">
            {`${vendors.length} vendors`}
          </Typography.Text>
        </Flex>
      </div>

      <div className="vendors-page__card">
        <Table<VendorAggregate>
          rowKey="vendor"
          columns={columns}
          dataSource={vendors}
          pagination={false}
          scroll={{ x: 'max-content' }}
        />
      </div>
    </div>
  )
}
