# Scenthaus — Fine Fragrances E-Commerce Website

A fully responsive e-commerce perfume website built with HTML, CSS, and vanilla JavaScript.

**Live site:** https://raheel239.github.io/scenthaus

## Features

- Light / dark mode with system preference detection
- Women's and Men's fragrance collections (6 perfumes each)
- Colour-coded scent note badges (floral, woody, oriental, citrus, spicy, fresh, and more)
- Filter fragrances by note type + live search
- Hover effects — cards lift with a gold border glow
- Two size options per perfume: 50ml (£50) and 100ml (£85)
- Persistent shopping cart via localStorage (survives page refresh)
- Quantity controls and automatic free delivery over £100
- Full checkout UI: Apple Pay, Google Pay, and card form — ready for Stripe integration
- Fully responsive across mobile, tablet, and desktop

## Pages

| Page | Description |
|---|---|
| `index.html` | Home — hero, best sellers, gender collection cards |
| `womens.html` | Women's fragrances with filter + search |
| `mens.html` | Men's fragrances with filter + search |
| `cart.html` | Shopping bag with order summary |
| `checkout.html` | Checkout with Apple Pay, Google Pay, and card payment |

## Tech Stack

- HTML5, CSS3 (custom properties for theming), vanilla JavaScript
- Google Fonts — Cormorant Garamond + Inter
- Stripe.js (ready to wire in with your publishable key)

## Activating Payments

1. Create a free account at [stripe.com](https://stripe.com)
2. Copy your publishable key from the Stripe dashboard
3. Replace `YOUR_STRIPE_KEY` in `js/checkout.js`

Apple Pay and Google Pay activate automatically through Stripe — no separate setup needed.
