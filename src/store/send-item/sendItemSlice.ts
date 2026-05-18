import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Product } from '../../types/product'
import type { RootState } from '../index'

export interface SendItemFilters {
  categories: string[]
  vendors: string[]
  price: [number, number]
}

export interface SendGiftDraft {
  productId: string
  color: string
  size: string
}

export interface SendItemState {
  search: string
  filters: SendItemFilters
  /** Set when the Item Details modal is open. */
  detailsProductId: string | null
  /** Set when the Send Gift modal is open (after picking color/size). */
  sendGift: SendGiftDraft | null
  /** Show the "Order Sent Successfully" toast modal. */
  successOpen: boolean
}

const PRICE_MIN = 0
const PRICE_MAX = 8000

const initialFilters: SendItemFilters = {
  categories: [],
  vendors: [],
  price: [PRICE_MIN, PRICE_MAX],
}

const initialState: SendItemState = {
  search: '',
  filters: initialFilters,
  detailsProductId: null,
  sendGift: null,
  successOpen: false,
}

const sendItemSlice = createSlice({
  name: 'sendItem',
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
    },
    toggleCategory(state, action: PayloadAction<string>) {
      const v = action.payload
      state.filters.categories = state.filters.categories.includes(v)
        ? state.filters.categories.filter((x) => x !== v)
        : [...state.filters.categories, v]
    },
    toggleVendor(state, action: PayloadAction<string>) {
      const v = action.payload
      state.filters.vendors = state.filters.vendors.includes(v)
        ? state.filters.vendors.filter((x) => x !== v)
        : [...state.filters.vendors, v]
    },
    setPriceRange(state, action: PayloadAction<[number, number]>) {
      state.filters.price = action.payload
    },
    clearFilters(state) {
      state.filters = initialFilters
    },
    // ── Flow control ─────────────────────────────────────────────────────
    openDetails(state, action: PayloadAction<string>) {
      state.detailsProductId = action.payload
    },
    closeDetails(state) {
      state.detailsProductId = null
    },
    openSendGift(state, action: PayloadAction<SendGiftDraft>) {
      state.detailsProductId = null
      state.sendGift = action.payload
    },
    closeSendGift(state) {
      state.sendGift = null
    },
    /**
     * Go back from the Send Gift modal to the Item Details modal,
     * keeping the same product selected.
     */
    backToDetails(state) {
      if (state.sendGift) {
        state.detailsProductId = state.sendGift.productId
        state.sendGift = null
      }
    },
    confirmSendGift(state) {
      state.sendGift = null
      state.successOpen = true
    },
    closeSuccess(state) {
      state.successOpen = false
    },
  },
})

export const {
  setSearch,
  toggleCategory,
  toggleVendor,
  setPriceRange,
  clearFilters,
  openDetails,
  closeDetails,
  openSendGift,
  closeSendGift,
  backToDetails,
  confirmSendGift,
  closeSuccess,
} = sendItemSlice.actions

export default sendItemSlice.reducer

// ── Selectors ────────────────────────────────────────────────────────────
const selectProducts = (s: RootState): Product[] => s.products.items
const selectSendItemState = (s: RootState) => s.sendItem

export const selectSearch = (s: RootState) => s.sendItem.search
export const selectFilters = (s: RootState) => s.sendItem.filters
export const selectDetailsProductId = (s: RootState) =>
  s.sendItem.detailsProductId
export const selectSendGiftDraft = (s: RootState) => s.sendItem.sendGift
export const selectSuccessOpen = (s: RootState) => s.sendItem.successOpen
export const selectPriceBounds = (): [number, number] => [PRICE_MIN, PRICE_MAX]

export const selectFilteredProducts = createSelector(
  selectProducts,
  selectSendItemState,
  (products, { search, filters }) => {
    const term = search.trim().toLowerCase()
    return products.filter((p) => {
      const matchesSearch =
        term === '' ||
        p.name.toLowerCase().includes(term) ||
        p.vendor.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
      const matchesCategory =
        filters.categories.length === 0 ||
        filters.categories.includes(p.category)
      const matchesVendor =
        filters.vendors.length === 0 || filters.vendors.includes(p.vendor)
      const matchesPrice =
        p.price >= filters.price[0] && p.price <= filters.price[1]
      return matchesSearch && matchesCategory && matchesVendor && matchesPrice
    })
  },
)

export const selectCategoryOptions = createSelector(selectProducts, (items) => {
  const counts = new Map<string, number>()
  for (const it of items)
    counts.set(it.category, (counts.get(it.category) ?? 0) + 1)
  return Array.from(counts.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([value, count]) => ({ value, label: value, count }))
})

export const selectVendorOptions = createSelector(selectProducts, (items) => {
  const counts = new Map<string, number>()
  for (const it of items)
    counts.set(it.vendor, (counts.get(it.vendor) ?? 0) + 1)
  return Array.from(counts.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([value, count]) => ({ value, label: value, count }))
})

export const selectDetailsProduct = createSelector(
  selectProducts,
  selectDetailsProductId,
  (items, id) => (id ? items.find((p) => p.id === id) ?? null : null),
)

export const selectSendGiftProduct = createSelector(
  selectProducts,
  selectSendGiftDraft,
  (items, draft) =>
    draft ? items.find((p) => p.id === draft.productId) ?? null : null,
)
