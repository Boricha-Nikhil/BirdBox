import type { Product, ProductCategory, ProductStatus } from '../types/product'

const u = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&h=600&q=80`

/** Curated set of public sneaker / shoe photos from Unsplash. */
const SHOE_IMAGES = [
  u('photo-1542291026-7eec264c27ff'),
  u('photo-1539185441755-769473a23570'),
  u('photo-1595950653106-6c9ebd614d3a'),
  u('photo-1606107557195-0e29a4b5b4aa'),
  u('photo-1608231387042-66d1773070a5'),
  u('photo-1551107696-a4b0c5a0d9a2'),
  u('photo-1543508282-6319a3e2621f'),
  u('photo-1525966222134-fcfa99b8ae77'),
  u('photo-1556906781-9a412961c28c'),
  u('photo-1620083817394-d3c4d59cbcfb'),
  u('photo-1597248374161-426f3d6b6e3c'),
  u('photo-1583500178690-f7fd39875f1b'),
]

const pickImages = (startIndex: number, count: number) =>
  Array.from(
    { length: count },
    (_, i) => SHOE_IMAGES[(startIndex + i) % SHOE_IMAGES.length],
  )

const NAMES = [
  'Air Max Runner',
  'Cloud Glide',
  'Velocity Pro',
  'Trail Stride',
  'Urban Pulse',
  'Court Classic',
  'Edge Sprint',
  'Marathon Lite',
  'Studio Flex',
  'Boost Rider',
  'Peak Trekker',
  'Zen Comfort',
]

const VENDORS = ['Amazon', 'Flipkart', 'Nike', 'Adidas', 'Puma', 'Reebok']
const CATEGORIES: ProductCategory[] = [
  'Running',
  'Casual',
  'Sports',
  'Trail',
  'Lifestyle',
  'Training',
]

const DESCRIPTION =
  "Unleash urban energy with every step. These kicks fuse street-smart style with athletic performance, built for those who don't just walk, but move with purpose. Engineered with responsive cushioning, breathable mesh, and a grippy rubber sole, they're designed to go the distance."

const COLORS = ['Green', 'Yellow', 'Red']
const SIZES = ['US-7', 'US-8', 'US-9']

const SHOWCASE_INDEX = 2

export const MOCK_PRODUCTS: Product[] = NAMES.map((name, i) => {
  const status: ProductStatus = i % 7 === 0 ? 'Inactive' : 'Active'
  return {
    id: `prod-${String(i + 1).padStart(3, '0')}`,
    name,
    price: 19 + ((i * 7) % 60),
    productCode: String(1234567 + i),
    status,
    category: CATEGORIES[i % CATEGORIES.length],
    vendor: VENDORS[i % VENDORS.length],
    images: i === SHOWCASE_INDEX ? pickImages(i, 6) : pickImages(i, 3),
    description: DESCRIPTION,
    colors: COLORS,
    sizes: SIZES,
  }
})
