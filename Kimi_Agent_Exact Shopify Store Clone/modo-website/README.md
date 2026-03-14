# Modo - Standalone Website

An exact 1:1 clone of the Modo Shopify store (bomhub-4.myshopify.com) as a standalone website with its own URL.

## Live Website
**URL:** https://bh36iab73ulak.ok.kimi.link

## Features

### Design (Exact Match)
- **Colors:** Black (#000000), White (#FFFFFF), Red accents
- **Font:** Inter (Helvetica-like sans-serif)
- **Layout:** Pixel-perfect replication of the original Shopify store

### Pages Included
1. **Homepage (index.html)** - Full homepage with all sections
2. **Product Page (product-lv-belt.html)** - Product detail with image gallery
3. **Collection Page (collection-belts.html)** - Product grid with sorting
4. **Cart Page (cart.html)** - Shopping cart with quantity controls
5. **Login Page (login.html)** - Customer login form
6. **Contact Page (contact.html)** - Contact form

### Sections Replicated
- Header with navigation (Home, Catalog, Contact, Shop by Collection)
- Language selector (English/العربية)
- Hero banner with 50% OFF promotion
- Trust badges (Fast Delivery, Cash on Delivery, Easy Returns)
- Collection grid (BELTS, EARBUDS, HATS, iPhone accessories, etc.)
- Featured product sections for each category
- Footer with newsletter signup
- Floating WhatsApp button

### Functionality
- Add to cart functionality (localStorage)
- Cart persistence across pages
- Quantity controls
- Mobile responsive menu
- Product image gallery on product pages
- Form validation
- Smooth scrolling

## File Structure
```
modo-website/
├── index.html              # Homepage
├── product-lv-belt.html    # Product page
├── collection-belts.html   # Collection page
├── cart.html               # Shopping cart
├── login.html              # Login page
├── contact.html            # Contact page
├── css/
│   └── style.css          # All styles
├── js/
│   └── main.js            # All JavaScript
└── README.md              # This file
```

## How to Use

### View the Website
Simply visit: **https://bh36iab73ulak.ok.kimi.link**

### Add More Products
1. Copy `product-lv-belt.html`
2. Rename to `product-[name].html`
3. Update product details (title, price, images)
4. Link from homepage or collection pages

### Add More Collections
1. Copy `collection-belts.html`
2. Rename to `collection-[name].html`
3. Update collection title and products
4. Add link in header dropdown menu

### Customize
- Edit `css/style.css` for styling changes
- Edit `js/main.js` for functionality changes
- Update images by replacing URLs

## Technical Details
- Pure HTML/CSS/JavaScript (no frameworks)
- LocalStorage for cart persistence
- Responsive design (mobile & desktop)
- No backend required
- Can be hosted on any static hosting service

## Credits
Original design by Modo (bomhub-4.myshopify.com)
