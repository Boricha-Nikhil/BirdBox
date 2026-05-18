import { ProductListHeader } from '../features/products/ProductListHeader'
import { ProductListPagination } from '../features/products/ProductListPagination'
import { ProductListToolbar } from '../features/products/ProductListToolbar'
import { ProductTable } from '../features/products/ProductTable'

export function ProductListPage() {
  return (
    <div className="product-list-page">
      <ProductListHeader />

      <div className="product-list-page__card">
        <ProductListToolbar />

        <div className="product-list-page__list-wrap">
          <ProductTable />
          <ProductListPagination />
        </div>
      </div>
    </div>
  )
}
