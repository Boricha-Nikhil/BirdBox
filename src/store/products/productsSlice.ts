import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { MOCK_PRODUCTS } from '../../data/mockProducts'
import type { Product, ProductStatusFilter } from '../../types/product'
import type { RootState } from '../index'

export interface ProductsState {
  items: Product[]
  filter: ProductStatusFilter
  search: string
  page: number
  pageSize: number
  selectedIds: string[]
}

const initialState: ProductsState = {
  items: MOCK_PRODUCTS,
  filter: 'all',
  search: '',
  page: 1,
  pageSize: 8,
  selectedIds: [],
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<ProductStatusFilter>) {
      state.filter = action.payload
      state.page = 1
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
      state.page = 1
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload
    },
    setPageSize(state, action: PayloadAction<number>) {
      state.pageSize = action.payload
      state.page = 1
    },
    setSelectedIds(state, action: PayloadAction<string[]>) {
      state.selectedIds = action.payload
    },
    clearSelection(state) {
      state.selectedIds = []
    },
    addProduct: {
      reducer(state, action: PayloadAction<Product>) {
        state.items.unshift(action.payload)
        state.page = 1
      },
      prepare(input: Omit<Product, 'id' | 'productCode'>) {
        const id = `prod-${Date.now().toString(36)}`
        const productCode = String(
          1_000_000 + Math.floor(Math.random() * 9_000_000),
        )
        return { payload: { ...input, id, productCode } satisfies Product }
      },
    },
    deleteProduct(state, action: PayloadAction<string>) {
      state.items = state.items.filter((p) => p.id !== action.payload)
      state.selectedIds = state.selectedIds.filter((id) => id !== action.payload)
    },
    toggleProductStatus(state, action: PayloadAction<string>) {
      const product = state.items.find((p) => p.id === action.payload)
      if (product) {
        product.status = product.status === 'Active' ? 'Inactive' : 'Active'
      }
    },
    bulkSetStatus(
      state,
      action: PayloadAction<{ ids: string[]; status: ProductsState['items'][number]['status'] }>,
    ) {
      const ids = new Set(action.payload.ids)
      for (const product of state.items) {
        if (ids.has(product.id)) product.status = action.payload.status
      }
    },
    bulkDeleteProducts(state, action: PayloadAction<string[]>) {
      const ids = new Set(action.payload)
      state.items = state.items.filter((p) => !ids.has(p.id))
      state.selectedIds = []
    },
  },
})

export const {
  setFilter,
  setSearch,
  setPage,
  setPageSize,
  setSelectedIds,
  clearSelection,
  addProduct,
  deleteProduct,
  toggleProductStatus,
  bulkSetStatus,
  bulkDeleteProducts,
} = productsSlice.actions

export default productsSlice.reducer

// ── Selectors ────────────────────────────────────────────────────────────
const selectProductsState = (s: RootState) => s.products

export const selectFilter = (s: RootState) => s.products.filter
export const selectSearch = (s: RootState) => s.products.search
export const selectPage = (s: RootState) => s.products.page
export const selectPageSize = (s: RootState) => s.products.pageSize
export const selectSelectedIds = (s: RootState) => s.products.selectedIds

export const selectStatusCounts = createSelector(
  selectProductsState,
  ({ items }) => ({
    all: items.length,
    active: items.filter((p) => p.status === 'Active').length,
    inactive: items.filter((p) => p.status === 'Inactive').length,
  }),
)

export const selectFilteredProducts = createSelector(
  selectProductsState,
  ({ items, filter, search }) => {
    const term = search.trim().toLowerCase()
    return items.filter((p) => {
      const matchesStatus =
        filter === 'all' ||
        (filter === 'active' && p.status === 'Active') ||
        (filter === 'inactive' && p.status === 'Inactive')
      const matchesSearch =
        term === '' ||
        p.name.toLowerCase().includes(term) ||
        p.productCode.includes(term)
      return matchesStatus && matchesSearch
    })
  },
)

export const selectPaginatedProducts = createSelector(
  selectFilteredProducts,
  selectPage,
  selectPageSize,
  (filtered, page, pageSize) => {
    const start = (page - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  },
)

export const selectFilteredTotal = createSelector(
  selectFilteredProducts,
  (list) => list.length,
)
