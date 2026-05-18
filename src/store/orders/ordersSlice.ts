import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AddressDetails, RecipientDetails } from '../../types/product'
import type { RootState } from '../index'

export type OrderStatus = 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered'

export interface Order {
  id: string
  productId: string
  productName: string
  productPrice: number
  productImage?: string
  color: string
  size: string
  sendAsGift: boolean
  recipient?: RecipientDetails
  address: AddressDetails
  status: OrderStatus
  createdAt: string
}

export interface OrdersState {
  items: Order[]
}

const initialState: OrdersState = {
  items: [],
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    placeOrder: {
      reducer(state, action: PayloadAction<Order>) {
        state.items.unshift(action.payload)
      },
      prepare(input: Omit<Order, 'id' | 'status' | 'createdAt'>) {
        return {
          payload: {
            ...input,
            id: `ord-${Date.now().toString(36)}-${Math.random()
              .toString(36)
              .slice(2, 6)}`,
            status: 'Confirmed' as OrderStatus,
            createdAt: new Date().toISOString(),
          },
        }
      },
    },
    updateOrderStatus(
      state,
      action: PayloadAction<{ id: string; status: OrderStatus }>,
    ) {
      const order = state.items.find((o) => o.id === action.payload.id)
      if (order) order.status = action.payload.status
    },
  },
})

export const { placeOrder, updateOrderStatus } = ordersSlice.actions
export default ordersSlice.reducer

// ── Selectors ────────────────────────────────────────────────────────────
export const selectAllOrders = (s: RootState) => s.orders.items
export const selectOrderCount = (s: RootState) => s.orders.items.length
