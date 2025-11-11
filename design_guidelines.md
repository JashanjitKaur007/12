# Wendor Vending Machine Platform - Design Guidelines

## Design Approach

**Hybrid Strategy**: Customer interface draws from modern e-commerce patterns (Shopify, Etsy) with kiosk-friendly interactions, while admin interface uses Material Design principles for efficient data management.

**Core Principle**: Create a unified design language that feels approachable for customers and powerful for administrators, maintaining consistency while serving distinct use cases.

## Typography System

**Font Families**:
- Primary: Inter or System UI Stack (San Francisco, Segoe UI, Roboto)
- Accent: Optional display font for product names/hero

**Hierarchy**:
- Display (Hero): 3xl-4xl (48-60px), font-bold
- Page Titles: 2xl-3xl (30-36px), font-semibold
- Section Headers: xl-2xl (24-30px), font-semibold
- Card Titles: lg-xl (18-24px), font-medium
- Body Text: base (16px), font-normal
- Supporting Text: sm (14px), font-normal
- Labels/Meta: xs-sm (12-14px), font-medium

## Spacing System

**Tailwind Units**: Standardize on 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-4 to p-8
- Section spacing: py-12 to py-24
- Grid gaps: gap-4 to gap-8
- Container max-width: max-w-7xl with px-4 md:px-6 lg:px-8

## Customer Interface Layout

### Homepage/Product Catalog
**Hero Section** (h-96 to h-screen on desktop):
- Full-width hero showcasing vending machine or featured products
- Overlay with blurred button backgrounds
- Primary CTA: "Browse Products" or "Start Shopping"
- Supporting text highlighting product count/categories

**Category Navigation**:
- Horizontal scrollable category pills below hero (sticky on scroll)
- Quick filter chips for brands, price ranges, dietary preferences
- Search bar prominently placed in header

**Product Grid**:
- 2 columns mobile (grid-cols-2), 3-4 columns tablet/desktop (md:grid-cols-3 lg:grid-cols-4)
- Product cards with:
  - Square/portrait product image (aspect-ratio-square or 3:4)
  - Product name (truncate after 2 lines)
  - Price (text-lg font-bold)
  - Brand name (text-sm)
  - Stock indicator badge (if low/out of stock)
  - Add to cart button (icon + text on hover)
- Hover state: Subtle elevation with shadow-lg

**Product Detail View**:
- Split layout: Image gallery (60%) + Product info (40%) on desktop
- Image: Large hero with thumbnail strip
- Details section:
  - Product name (text-3xl)
  - Brand + Category tags
  - Price (text-4xl font-bold)
  - Description (max-w-prose)
  - Nutrition/specs accordion
  - Quantity selector + Add to cart (sticky on mobile)

**Shopping Cart**:
- Slide-in panel (from right) or dedicated page
- Cart items list with thumbnail, name, quantity controls, subtotal
- Sticky footer with total + checkout CTA

### Checkout Flow
- Multi-step: Cart Review → Payment → Confirmation
- Progress indicator at top
- Order summary sidebar (desktop) or collapsible section (mobile)
- Large touch-friendly payment method buttons

## Admin Dashboard Layout

### Dashboard Home
**Stats Overview**:
- 4-column grid of metric cards (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Each card: Icon, label, large number, trend indicator
- Metrics: Total products, Active machines, Today's sales, Low stock items

**Recent Activity Panel**:
- Table or card list showing recent orders/transactions
- Quick action buttons for common tasks

### Product Management
**Products List View**:
- Data table with columns: Image (small), Name, SKU, Category, Price, Stock, Status, Actions
- Sortable columns
- Bulk action toolbar (appears on selection)
- Filters sidebar: Category, Brand, Price range, Stock status
- Search with autocomplete
- Add Product button (primary, top-right)

**Product Form** (Create/Edit):
- Two-column layout on desktop (Form fields 60% + Preview 40%)
- Sections with clear dividers:
  - Basic Info (name, SKU, barcode)
  - Pricing & Tax (price, GST, cess)
  - Classification (category, brand, subcategory dropdowns)
  - Physical Details (weight, dimensions)
  - Images (drag-and-drop upload zone with preview grid)
  - Inventory (stock levels, shelf life)
- Sticky action bar at bottom: Cancel, Save Draft, Publish

### Category & Brand Management
- Kanban or list view with inline editing
- Nested category tree visualization
- Drag-to-reorder functionality

### Orders/Transactions
- Filterable table with date range picker
- Order detail modal with timeline of events
- Export to CSV functionality
- Status badges (pending, completed, refunded)

## Component Library

### Navigation
**Customer Header**:
- Logo (left), Search bar (center), Cart icon with badge + User menu (right)
- Mobile: Hamburger menu, search icon, cart icon
- Sticky on scroll with backdrop blur

**Admin Sidebar**:
- Collapsible sidebar (always visible on lg+)
- Grouped navigation items with icons
- Active state indicator (border or background)
- User profile at bottom with role badge

### Buttons
- **Primary**: Solid background, font-semibold, px-6 py-3, rounded-lg
- **Secondary**: Outline or ghost style
- **Icon buttons**: Square (p-2), rounded for consistent hit target (min 44x44px)
- **Touch targets**: Minimum 48x48px for customer interface

### Cards
- Consistent border-radius (rounded-lg to rounded-xl)
- Subtle shadow (shadow-sm default, shadow-md on hover)
- Padding: p-4 to p-6
- Clean separation with borders or subtle backgrounds

### Forms
- Input fields: Consistent height (h-12), rounded borders, focus ring
- Labels: font-medium, mb-2
- Helper text: text-sm below inputs
- Error states: Border accent + error message
- Dropdowns/selects with search for long lists
- File upload: Drag-drop zone with preview

### Tables
- Zebra striping for readability
- Sticky header on scroll
- Row hover state
- Responsive: Stack to cards on mobile
- Pagination or infinite scroll for large datasets

### Modals/Dialogs
- Centered with backdrop overlay
- Max-width constraints (max-w-lg to max-w-4xl based on content)
- Header with title + close button
- Footer with action buttons (right-aligned)
- Smooth slide-up animation on mobile

### Badges & Tags
- Rounded-full or rounded-md
- Consistent padding (px-2.5 py-0.5 to px-3 py-1)
- Use for: Stock status, categories, order status

### Loading States
- Skeleton screens for content-heavy areas
- Spinners for actions
- Progress bars for multi-step processes

## Images Strategy

**Hero Images**:
- Customer homepage: Modern vending machine or product collage
- Dimensions: 1920x800px (desktop), 768x600px (mobile)
- Overlay with gradient for text readability

**Product Images**:
- Primary: Square format (1:1) or portrait (3:4), minimum 800x800px
- Thumbnails: 200x200px
- Lazy loading for grid views
- Fallback placeholder for missing images

**Supporting Imagery**:
- About/Features sections: Vending machines in use, product variety
- Admin: Icons for empty states, illustrations for onboarding

## Responsive Breakpoints

- Mobile: base (< 768px) - Single column, touch-optimized, bottom navigation for customer
- Tablet: md (768px+) - 2-3 columns, side navigation appears
- Desktop: lg (1024px+) - Full layout with sidebar, 3-4 column grids
- Wide: xl (1280px+) - Maintain max-w-7xl container, utilize whitespace

## Accessibility

- ARIA labels for icon-only buttons
- Keyboard navigation support (focus indicators)
- Sufficient contrast ratios
- Form validation with clear error messaging
- Alt text for all product images
- Touch targets minimum 48x48px (customer interface)

## Design Patterns by Feature

**Search**: Dropdown with recent searches + suggested products (customer), instant filter (admin)

**Filters**: Sidebar panel (desktop), bottom sheet (mobile) with apply/clear actions

**Notifications**: Toast messages (top-right) for success/error states

**Empty States**: Illustration + helpful message + primary action

**Pagination**: Number buttons + prev/next for admin tables; infinite scroll for customer product grids

This design system ensures Wendor delivers a seamless, professional experience for both customers browsing products and administrators managing the platform.