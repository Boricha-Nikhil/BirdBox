# BIRDBOX — Vendor & Gifting Demo

A modern e-commerce admin demo built with **React 19**, **TypeScript**, **Vite**, **Ant Design 6**, and **Redux Toolkit**. It implements two role-based experiences (Vendor / Administrator), a multi-step "Send Gift" flow, a moderated product catalog, and a fully responsive UI with light/dark theming.

## Demo accounts

| Email | Password | Role |
|---|---|---|
| `mia@birdbox.com` | `birdbox123` | Vendor |
| `admin@demo.com` | `admin123` | Administrator |

Click a demo account row on the Login page to autofill the form.

---

## Quick start

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev          # → http://localhost:5173

# Type-check, bundle, lint
npm run build
npm run lint

# Preview the production bundle
npm run preview
```

Tested with **Node 18+**.

---

## What's inside

### Pages
- **Login** — Two-column branded layout with email/password sign-in, "remember me", error alerts, autofill from demo-account cards. Persists session in `localStorage`.
- **Dashboard** — Role-aware:
  - *Vendor*: My Products / Active Listings / Orders Received / Total Sales + recent orders + tips.
  - *Administrator*: Total Vendors / Total Products / Total Orders / Platform Revenue + latest orders + top vendors bar-chart.
- **Product List** — Card-styled rows inside a scrollable container, status tabs with live counts, bulk actions (Activate / Deactivate / Delete), three-dot per-row menu (Toggle Status, Delete with confirm), Add Product modal (vendor only).
- **Order List** — Antd table of all orders with status pills, recipient/self labels, ship-to, formatted dates.
- **Send Item** *(vendor only)* — Item grid with hover Send-button reveal, Item Details modal with image carousel + color/size pickers, Send Gift modal with optional recipient toggle.
- **Vendors** *(admin only)* — Aggregated vendor stats: product count, active ratio (e.g. `5/6`), orders, revenue.

### State (Redux Toolkit)
```
store/
├── auth/authSlice.ts          login/logout + localStorage persistence
├── products/productsSlice.ts  products + selection + filters + bulk actions
├── send-item/sendItemSlice.ts UI state + flow control for the send-gift wizard
├── orders/ordersSlice.ts      placed orders
└── dashboard/dashboardSelectors.ts  memoized aggregates (top vendors, totals)
```
All cross-slice reads go through `createSelector` to memoize derived data.

### Routing
- `/login` — public.
- `/dashboard`, `/products`, `/orders` — any authenticated user.
- `/send-item` — vendor only.
- `/vendors` — administrator only.

`<ProtectedRoute roles={…}>` redirects unauthenticated users to `/login` (remembering where they came from) and role-mismatched users to `/dashboard`.

### Reusable UI components (`src/components/ui/`)
- **`Card`** — generic surface (padding presets, hover/clickable variants).
- **`Checkbox`** — own checkbox built from scratch with SVG tick (full keyboard a11y).
- **`SafeImage`** — `<img>` with automatic placeholder fallback on load error.
- **`StatCard`** — dashboard KPI card.
- **`StatusFilterTabs`** — compact bordered tab strip with count badges.
- **`StatusTag`**, **`ProductInfoCell`**, **`ProductIdCell`**, **`RowActionButton`**, **`OptionButton`**, **`OptionGroup`**, **`ItemCard`**, **`ProductThumbnail`**.

### Reusable form atoms (`src/components/ui/form/`)
- **`FormInput`**, **`FormTextArea`**, **`FormSelect`**, **`FormFileUpload`** — all wrap antd `Form.Item` and auto-attach `required` validation.

### Theme
- antd `ConfigProvider` runs the **light/dark algorithm** based on a `ThemeModeContext` toggle.
- All hand-rolled CSS uses **CSS custom properties** (`--app-bg-card`, `--app-border`, `--app-text` …) declared once at `:root` and overridden inside `[data-theme="dark"]` — so flipping the switch in the sidebar instantly re-themes everything in one pass. See `src/index.css` for the token map.
- Chosen mode is persisted in `localStorage` under `birdbox.theme`.

### Responsive
See **[RESPONSIVE.md](./RESPONSIVE.md)** for the full strategy. TL;DR:
- Sidebar becomes a `Drawer` opened by a hamburger top bar on screens ≤ 768px.
- Item grid reflows from 4-up → 3-up → 2-up → 1-up via `auto-fill, minmax(…)`.
- Modals consume nearly the full viewport on phones.
- All tables use `scroll={{ x: 'max-content' }}` so they're swipeable on narrow screens.

---

## Project layout

```
src/
├── App.tsx                       Routes (public + protected)
├── main.tsx                      Vite entry
├── index.css                     Global tokens, theme variables, all hand-written CSS
├── assets/                       Static SVGs (logo)
├── components/
│   ├── ProtectedRoute.tsx        Role-aware route guard
│   └── ui/                       Reusable building blocks
│       └── form/                 Form field wrappers
├── data/                         Mock fixtures
├── features/
│   ├── dashboard/                StatCard, RecentOrdersList, Vendor/Admin dashboards
│   ├── products/                 Toolbar, Table, columns hook, Add Product / Success modals
│   └── send-item/                TopBar, Filters, Item grid, Details modal, Send Gift modal
├── hooks/
│   └── useMediaQuery.ts          SSR-safe media-query hook (useSyncExternalStore)
├── layouts/
│   └── DashboardLayout.tsx       Sidebar + content + footer; switches to Drawer on mobile
├── pages/                        Route-level components (one per URL)
├── providers/                    AppProviders (Redux + Router + antd theme)
├── store/                        Redux Toolkit slices and selectors
├── theme/antdTheme.ts            antd token overrides
├── types/                        Shared TypeScript types
└── utils/fileToDataUrl.ts        Convert an Upload file list → base64 data URLs
```

---

## Notable patterns

1. **Derived state instead of `useEffect` for resets.** When a different product opens in a modal, we detect the `item.id` change *during render* and reset associated state — no cascading-render lint warnings.
2. **`useSyncExternalStore` for media queries.** Same reason — subscribe to the browser without an effect-driven setState.
3. **Memoized selectors everywhere.** `selectFilteredProducts`, `selectStatusCounts`, `selectVendorAggregates`, `selectPlatformStats` — every list / count / chart subscribes to a `createSelector` result.
4. **Modal sub-state stays local.** Form fields, active image index, chosen color/size — these are ephemeral and live in component state. Only "data" or "open" state goes to Redux.
5. **Action `prepare` callbacks** for `addProduct` and `placeOrder` generate IDs + timestamps inside the slice instead of relying on consumers.

---

## Available npm scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start Vite dev server (HMR). |
| `npm run build` | Type-check (`tsc -b`) + production bundle (`vite build`). |
| `npm run preview` | Serve the production bundle locally. |
| `npm run lint` | Run ESLint over the source tree. |

---

## License

This is a demo / assignment project — feel free to use, fork, or learn from it.
