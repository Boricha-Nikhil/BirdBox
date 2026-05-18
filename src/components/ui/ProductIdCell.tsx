import { Flex, Typography } from 'antd'

type ProductIdCellProps = {
  productCode: string
}

export function ProductIdCell({ productCode }: ProductIdCellProps) {
  return (
    <Flex vertical gap={2}>
      <Typography.Text type="secondary" style={{ fontSize: 12 }}>
        Product ID
      </Typography.Text>
      <Typography.Text strong>{productCode}</Typography.Text>
    </Flex>
  )
}
