import { Flex, Typography, theme } from 'antd'
import { ProductThumbnail } from './ProductThumbnail'

type ProductInfoCellProps = {
  name: string
  price: number
}

const formatPrice = (n: number) =>
  `$ ${n.toLocaleString('en-US', { minimumFractionDigits: 0 })}`

export function ProductInfoCell({ name, price }: ProductInfoCellProps) {
  const { token } = theme.useToken()
  return (
    <Flex align="center" gap={12}>
      <ProductThumbnail />
      <Flex vertical gap={2}>
        <Typography.Text strong>{name}</Typography.Text>
        <Typography.Text style={{ color: token.colorSuccess, fontSize: 13 }}>
          {formatPrice(price)}
        </Typography.Text>
      </Flex>
    </Flex>
  )
}
