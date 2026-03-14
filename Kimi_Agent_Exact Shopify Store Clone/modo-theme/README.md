# Modo Shopify Theme

A complete 1:1 clone of the Modo Shopify store theme. This theme replicates the exact design, layout, and functionality of the original store.

## Theme Features

### Header
- Sticky navigation with logo centered
- Navigation links: Home, Catalog, Contact, Shop by Collection
- Dropdown menu for collections
- Search, Account, and Cart icons
- Language selector (English/العربية)
- Mobile responsive hamburger menu

### Homepage Sections
1. **Hero Banner** - Large promotional banner with 50% OFF messaging
2. **Trust Badges** - Fast Delivery, Cash on Delivery, Easy Returns
3. **Collection Grid** - Shop by collection with category images
4. **Featured Collections** - Product grids for each category:
   - BELTS
   - WALLETS
   - HATS
   - SHAVERS
   - Women's Accessories
   - iPhone Accessories
   - EARBUDS
   - Men's Accessories
   - WATCHES

### Product Cards
- Image slideshow on hover
- Sale badge for discounted products
- Product title
- Sale price (in LE currency) and crossed-out regular price
- Add to cart / Choose buttons

### Product Page
- Image gallery with navigation
- Product title and pricing
- Color variant selector
- Quantity selector
- Add to cart button
- Buy it now (Shop Pay) button
- Related products section
- Customer reviews section (Arabic)

### Collection Page
- Collection title and item count
- Sort dropdown (Featured, Best Selling, Price, etc.)
- Grid/List view toggle
- Product grid with pagination

### Cart Page
- Cart items with images
- Quantity controls
- Remove item button
- Order notes
- Subtotal
- Checkout button
- "You may also like" section

### Footer
- Newsletter signup
- Copyright
- Terms and Policies link

### Additional Features
- Floating WhatsApp button
- Responsive design for mobile and desktop
- Smooth animations and transitions

## Theme Structure

```
modo-theme/
├── assets/
│   ├── base.css          # Base styles and reset
│   └── theme.js          # Theme JavaScript functionality
├── config/
│   ├── settings_data.json
│   └── settings_schema.json
├── layout/
│   └── theme.liquid      # Main layout template
├── locales/
│   └── en.default.json   # Translation strings
├── sections/
│   ├── announcement-bar.liquid
│   ├── collection-grid.liquid
│   ├── featured-collection.liquid
│   ├── footer.liquid
│   ├── header.liquid
│   ├── hero-banner.liquid
│   └── trust-badges.liquid
├── snippets/
│   └── product-card.liquid
├── templates/
│   ├── 404.liquid
│   ├── cart.liquid
│   ├── collection.liquid
│   ├── index.liquid
│   ├── list-collections.liquid
│   ├── page.contact.liquid
│   ├── page.liquid
│   ├── product.liquid
│   ├── search.liquid
│   └── customers/
│       ├── account.liquid
│       ├── login.liquid
│       └── register.liquid
└── README.md
```

## Installation Instructions

### Method 1: Using Shopify CLI (Recommended)

1. **Install Shopify CLI**
   ```bash
   npm install -g @shopify/cli @shopify/theme
   ```

2. **Login to your Shopify store**
   ```bash
   shopify auth login --store your-store.myshopify.com
   ```

3. **Navigate to the theme directory**
   ```bash
   cd modo-theme
   ```

4. **Push the theme to your store**
   ```bash
   shopify theme push
   ```

### Method 2: Using Shopify Admin

1. **Zip the theme files**
   - Compress all files in the `modo-theme` folder into a zip file

2. **Upload via Shopify Admin**
   - Go to your Shopify Admin
   - Navigate to **Online Store > Themes**
   - Click **Add theme > Upload zip file**
   - Select the `modo-theme.zip` file
   - Click **Upload file**

3. **Publish the theme**
   - Once uploaded, click **Actions > Publish** to make it live

### Method 3: Using Theme Kit

1. **Install Theme Kit**
   ```bash
   curl -s https://raw.githubusercontent.com/Shopify/themekit/master/scripts/install.py | python
   ```

2. **Create a config file**
   Create `config.yml` in the theme directory:
   ```yaml
   development:
     password: your-theme-kit-password
     theme_id: your-theme-id
     store: your-store.myshopify.com
   ```

3. **Deploy the theme**
   ```bash
   theme deploy
   ```

## Configuration

### Theme Settings

Access theme settings via **Online Store > Themes > Customize**:

- **Colors**: Customize text, background, primary, and sale colors
- **Typography**: Choose header and body fonts
- **Social Media**: Configure WhatsApp number

### Section Settings

Each section can be customized in the theme editor:

- **Hero Banner**: Upload promotional banner image
- **Trust Badges**: Customize icons and text
- **Collection Grid**: Select which collections to display
- **Featured Collections**: Choose collections and number of products

## Required Setup

### 1. Create Collections

Create the following collections in your Shopify admin:
- BELTS
- EARBUDS
- HATS
- iPhone Accessories
- Men's Accessories
- SHAVERS
- WALLETS
- WATCHES
- Women's Accessories

### 2. Add Products

Add products to each collection with:
- Product images
- Prices (compare at price for sale items)
- Variants (color, size, etc.)

### 3. Configure Pages

Create the following pages:
- Contact page (`/pages/contact`)
- Terms and Policies page (`/policies/terms-of-service`)

### 4. Set Up Payment Methods

Enable payment methods including:
- Cash on Delivery (for Egyptian market)
- Credit Cards
- Shop Pay

## Customization

### Changing Colors

Edit `config/settings_schema.json` or use the theme editor to change:
- Text color: `#000000` (black)
- Background color: `#FFFFFF` (white)
- Sale price color: `#FF0000` (red)
- Sale badge background: `#000000` (black)

### Changing Fonts

The theme uses system fonts by default. To use custom fonts:
1. Go to **Theme Settings > Typography**
2. Select fonts from Shopify's font library

### Adding/Removing Sections

1. Go to **Online Store > Themes > Customize**
2. Click **Add section** to add new sections
3. Drag sections to reorder
4. Click the eye icon to hide sections

## Troubleshooting

### Theme not uploading
- Ensure all files are properly zipped
- Check that `theme.liquid` exists in the layout folder
- Verify file sizes are under Shopify's limits

### Images not showing
- Upload images to Shopify's Files section
- Update image URLs in section settings

### Styles not applying
- Clear browser cache
- Check for CSS syntax errors
- Verify `base.css` is properly linked in `theme.liquid`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Credits

This theme is a clone of the Modo Shopify store (bomhub-4.myshopify.com) for development and educational purposes.

## License

This theme is provided as-is for development purposes. Please ensure you have proper authorization before using this theme for commercial purposes.
