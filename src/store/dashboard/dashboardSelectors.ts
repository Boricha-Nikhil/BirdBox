import { createSelector } from '@reduxjs/toolkit'
import { selectAllOrders } from '../orders/ordersSlice'
import type { RootState } from '../index'

const selectAllProducts = (s: RootState) => s.products.items

/** Headline metrics that work for either role. */
export const selectPlatformStats = createSelector(
  selectAllProducts,
  selectAllOrders,
  (products, orders) => {
    const activeProducts = products.filter((p) => p.status === 'Active').length
    const revenue = orders.reduce((sum, o) => sum + o.productPrice, 0)
    const vendorCount = new Set(products.map((p) => p.vendor)).size
    return {
      totalProducts: products.length,
      activeProducts,
      inactiveProducts: products.length - activeProducts,
      totalOrders: orders.length,
      revenue,
      vendorCount,
      avgOrderValue: orders.length > 0 ? revenue / orders.length : 0,
    }
  },
)

export type VendorAggregate = {
  vendor: string
  productCount: number
  activeCount: number
  orderCount: number
  revenue: number
}

/** Group products and orders by vendor name for the admin views. */
export const selectVendorAggregates = createSelector(
  selectAllProducts,
  selectAllOrders,
  (products, orders): VendorAggregate[] => {
    const map = new Map<string, VendorAggregate>()
    for (const p of products) {
      const row = map.get(p.vendor) ?? {
        vendor: p.vendor,
        productCount: 0,
        activeCount: 0,
        orderCount: 0,
        revenue: 0,
      }
      row.productCount += 1
      if (p.status === 'Active') row.activeCount += 1
      map.set(p.vendor, row)
    }
    // Attribute each order to the vendor that owns its product.
    const productVendor = new Map(products.map((p) => [p.id, p.vendor]))
    for (const o of orders) {
      const vendor = productVendor.get(o.productId)
      if (!vendor) continue
      const row = map.get(vendor)
      if (!row) continue
      row.orderCount += 1
      row.revenue += o.productPrice
    }
    return Array.from(map.values()).sort(
      (a, b) => b.productCount - a.productCount,
    )
  },
)

/** Most recent N orders for the dashboard "Recent Activity" lists. */
export const makeSelectRecentOrders = (limit: number) =>
  createSelector(selectAllOrders, (orders) => orders.slice(0, limit))
