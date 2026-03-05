# Ajwad The Perfume Store

## Current State

Full AJWAD eCommerce store with Home, Shop, Product Detail, Cart, Checkout, Order Confirmation, About, Contact, and Admin pages. Admin dashboard (password: ajwad2024) manages products and orders via localStorage. All authentication is frontend-only using hardcoded password and sessionStorage. No SEO metadata, no Instagram feed section, no WhatsApp contact button, no user management.

## Requested Changes (Diff)

### Add
- **Super admin password change**: In the Admin dashboard, a "Settings" tab where the super admin can change their own password (stored in localStorage, default: ajwad2024).
- **Sub-user management**: Super admin can create sub-admin accounts with username + password (stored in localStorage), and modify or delete them. Sub-admins log in with their credentials and can access the dashboard.
- **Product image update in dashboard**: In the Products tab, each product row gets an "Edit" button opening a modal to update the product photo (upload new image, stored as base64 in localStorage), name, description, price, and stock.
- **Home page photo update via admin**: The Settings tab includes a "Homepage Banners" section where the super admin can upload replacement images for the hero grid (4 slots) and the about teaser section (2 slots), stored in localStorage.
- **Google SEO panel**: In the Admin dashboard Settings tab, an "SEO Settings" section for editing page title, meta description, meta keywords, and OG image URL. Changes update the document `<head>` tags in real time.
- **Instagram feed section on Home page**: A static Instagram-style section on the homepage displaying the 20 uploaded product photos in a grid with a link to @ajwadperfumeesofficial. Clicking any photo opens the Instagram profile. No live API — purely decorative/static.
- **WhatsApp floating button**: A fixed floating WhatsApp button on all storefront pages (not admin) linking to `https://wa.me/919353622263` with a customisable message. Opens WhatsApp in a new tab.

### Modify
- **Admin tabs**: Add a third "Settings" tab to the existing Products/Orders tabs.
- **Admin login**: Support both super admin credentials and sub-user credentials. Show the username for sub-admins after login.
- **Home page hero grid**: Read from localStorage overrides if present; fall back to default product images.

### Remove
- Nothing removed.

## Implementation Plan

1. Create `src/frontend/src/utils/adminAuth.ts` — helper functions to read/write admin credentials (super admin password + sub-users) from localStorage.
2. Create `src/frontend/src/utils/seoManager.ts` — helper to get/set SEO meta tags in document head from localStorage.
3. Update `src/frontend/src/pages/Admin.tsx`:
   - Support both super admin and sub-user login with username + password fields (super admin uses username "admin").
   - Add "Settings" tab with three sections: Change Password, User Management (create/edit/delete sub-admins), SEO Settings, Homepage Banners.
   - In Products tab, add Edit button per row opening a modal for name, description, price, stock, and image upload (base64).
   - Persist product edits in localStorage.
4. Update `src/frontend/src/pages/Home.tsx`:
   - Hero grid reads from localStorage override images if set.
   - Add Instagram feed section with 20 product photos in a 4-5 column grid, Instagram branding, and @ajwadperfumeesofficial link.
5. Update `src/frontend/src/App.tsx`:
   - Apply SEO meta tags from localStorage on mount.
   - Add WhatsApp floating button on all non-admin pages.
6. No backend changes needed (all localStorage-based).
