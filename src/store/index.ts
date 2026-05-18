import { configureStore } from '@reduxjs/toolkit'
import authReducer from './auth/authSlice'
import ordersReducer from './orders/ordersSlice'
import productsReducer from './products/productsSlice'
import sendItemReducer from './send-item/sendItemSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    sendItem: sendItemReducer,
    orders: ordersReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
