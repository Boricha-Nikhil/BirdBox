import { Empty } from 'antd'
import { ItemCard } from '../../components/ui/ItemCard'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  openDetails,
  selectFilteredProducts,
} from '../../store/send-item/sendItemSlice'

export function ItemGrid() {
  const dispatch = useAppDispatch()
  const products = useAppSelector(selectFilteredProducts)

  if (products.length === 0) {
    return (
      <div style={{ padding: '48px 0' }}>
        <Empty description="No items match your filters" />
      </div>
    )
  }

  return (
    <div className="item-grid">
      {products.map((p) => (
        <ItemCard
          key={p.id}
          name={p.name}
          price={p.price}
          metaLabel="Vendor"
          metaValue={p.vendor}
          images={p.images}
          onSend={() => dispatch(openDetails(p.id))}
        />
      ))}
    </div>
  )
}
