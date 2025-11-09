# SAMAR — Handcrafted Wooden Tables

A minimalist luxury website showcasing handcrafted wooden tables with granite-inspired splatter finishes.

## Design Philosophy

Inspired by high-end fashion brands and editorial magazines, this website embraces:

- **Minimalism**: Clean layouts, generous white space
- **Elegant Typography**: Cormorant Garamond (display) + Montserrat (body)
- **Subtle Interactions**: Smooth transitions, understated animations
- **Quality Over Quantity**: Focus on craftsmanship and detail

## Features

### 1. Hero Section
- Full-screen introduction with elegant typography
- Scroll indicator for intuitive navigation
- Minimalist call-to-action

### 2. Collection Gallery
- Clean grid layout
- Smart filtering (All, Round, Square, Rectangular)
- Hover effects with subtle elevation
- Click to view details

### 3. Product Details
- Full-screen modal with large imagery
- Comprehensive specifications
- Story behind each piece
- 360° view and zoom options (simulated)

### 4. About Section
- Brand philosophy and craftsmanship
- Three core values showcase
- Editorial-style content layout

### 5. Contact Form
- Minimalist form design
- Social media links
- Success confirmation

## Technology

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, Grid, Flexbox
- **Vanilla JavaScript**: No frameworks, pure performance
- **Google Fonts**: Cormorant Garamond, Montserrat

## Quick Start

1. **Open the website**:
   ```bash
   # Simply open index.html in your browser
   # Or use a local server:
   python -m http.server 8000
   ```

2. **Customize**:
   - Edit `products.js` to change products
   - Modify `styles.css` for colors/fonts
   - Update social links in `index.html`

## Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --color-bg: #ffffff;
    --color-text: #1a1a1a;
    --color-border: #e5e5e5;
}
```

### Products
Edit `products.js`:
```javascript
{
    name: "Your Table Name",
    category: "Coffee Table",
    shape: "round", // round, square, rectangular
    description: "...",
    // ...
}
```

### Social Links
Update in `index.html`:
```html
<a href="https://wa.me/yourwhatsapp">WhatsApp</a>
<a href="https://instagram.com/youraccount">Instagram</a>
<a href="https://tiktok.com/@youraccount">TikTok</a>
```

## File Structure

```
├── index.html          # Main HTML structure
├── styles.css          # All styling (minimalist)
├── script.js           # Interactions and functionality
├── products.js         # Product data
└── README.md          # This file
```

## Design Inspiration

- **Chanel**: Timeless elegance, black & white
- **The Row**: Minimalism, quality materials
- **COS**: Clean lines, functional beauty
- **Kinfolk Magazine**: Editorial layouts, white space
- **Cereal Magazine**: Typography, photography

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- No external frameworks
- Minimal JavaScript
- Optimized CSS
- Fast load times
- Smooth animations (60fps)

## Responsive

✓ Desktop (1920px and above)  
✓ Laptop (1024px - 1920px)  
✓ Tablet (768px - 1024px)  
✓ Mobile (375px - 768px)

## Deployment

### GitHub Pages
```bash
1. Push to GitHub
2. Settings → Pages
3. Select main branch
4. Done!
```

### Netlify
Drag and drop the folder to netlify.com

### Vercel
```bash
npx vercel
```

## Future Enhancements

- [ ] Add real product images
- [ ] Connect to CMS (Contentful, Strapi)
- [ ] E-commerce integration
- [ ] Multi-language support
- [ ] Blog section
- [ ] Customer testimonials

## Credits

**Typography**: Google Fonts  
**Design**: Minimalist luxury aesthetic  
**Brand**: SAMAR

---

## License

MIT License - Free for personal and commercial use

---

**SAMAR** — Handcrafted wooden tables  
Where craftsmanship meets contemporary design

---

*Created with attention to detail and love for simplicity*
