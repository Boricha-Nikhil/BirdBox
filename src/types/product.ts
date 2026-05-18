export type ProductStatus = 'Active' | 'Inactive'

export type ProductCategory =
  | 'Running'
  | 'Casual'
  | 'Sports'
  | 'Trail'
  | 'Lifestyle'
  | 'Training'

export interface Product {
  id: string
  name: string
  price: number
  productCode: string
  status: ProductStatus
  category: ProductCategory
  vendor: string
  images: string[]
  description: string
  colors: string[]
  sizes: string[]
  processingTime?: string
}

export type ProductStatusFilter = 'all' | 'active' | 'inactive'

export interface RecipientDetails {
  email: string
  name: string
  company: string
}

export interface AddressDetails {
  line1: string
  line2?: string
  country: string
  zipCode: string
  city: string
  state: string
}

export interface OrderDraft {
  productId: string
  color: string
  size: string
  recipient: RecipientDetails
  address: AddressDetails
}
