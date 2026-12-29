<div align="center">

# ⚡ TechNova — Premium Technology E-Commerce Storefront

**A modern, white-theme multi-page technology & electronics storefront designed for Peshawar, Khyber Pakhtunkhwa, Pakistan.**

[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111827)](#)
[![Theme](https://img.shields.io/badge/Theme-Premium%20White-FFFFFF?style=for-the-badge)](#)
[![Currency](https://img.shields.io/badge/Currency-PKR%20(Demo)-F97316?style=for-the-badge)](#)

[Features](#-key-features) • [Pages](#-pages-overview) • [Design System](#-design-system) • [Structure](#-project-structure) • [Run Locally](#-run-locally)

</div>

---

## 📌 Overview

**TechNova** is a production-styled frontend e-commerce demonstration built with **pure HTML5, CSS3, and Vanilla JavaScript (ES6+)**—without React, Vue, Bootstrap, or Tailwind CSS. It delivers an international electronics retail experience tailored for university students, IT professionals, software developers, gamers, and tech enthusiasts in **Peshawar, Pakistan**.

---

## ✨ Key Features

- **Glassmorphic Floating Navbar & Full-Bleed Hero**: Translucent frosted-glass navigation bar, full-section hero photography, and an interactive **Featured Spotlight** widget (live tab switching between MacBook, Audio, and Smartwatch).
- **8 Curated Tech Categories**: Laptops & Computers, Smartphones, Gaming Accessories, Headphones & Audio, Smart Watches, Keyboards & Mouse, Networking Devices, and Computer Accessories.
- **Live Filtering, Search & Sorting**: Multi-filter shop sidebar (category, brand, PKR price range slider, minimum rating, stock & deals) with mobile slide-out drawer and sorting (`Default`, `Price: Low to High`, `Price: High to Low`, `Newest`, `Best Rated`).
- **Persistent Cart & Wishlist**: Powered by `localStorage` with live header badge counters, quantity controls, automatic PKR subtotal/delivery/grand total calculation, and a Demo Checkout preview modal.
- **Product Details & Quick View**: Multi-image thumbnail gallery, technical specifications table, stock indicator, WhatsApp inquiry placeholder button, and related products.
- **Smooth Animations & Premium Loader**: Full-screen white loader with orange spinner, `IntersectionObserver` scroll reveals, toast notifications, and `prefers-reduced-motion` support.
- **Responsive Design**: Optimized for Desktop (`1440px+`), Laptop (`1024px`), Tablet (`768px`), and Mobile (`375px–430px`).

---

## 📄 Pages Overview

| Page | File | Purpose |
| :--- | :--- | :--- |
| **Home** | `index.html` | Announcement bar, glassmorphic hero spotlight, 8 categories, trending products, promo banner, best sellers, value props, sample testimonials slider, and newsletter |
| **Shop** | `shop.html` | Full product catalog with sidebar/drawer filters, search, sorting, and Load More pagination |
| **Product Details** | `product.html` | Dynamic product view (`?id=`), image gallery, specs table, quantity selector, and related items |
| **Categories** | `categories.html` | All 8 categories linking directly to pre-filtered `shop.html` views |
| **Wishlist** | `wishlist.html` | Saved items persisted in `localStorage` with quick Add to Cart |
| **Shopping Cart** | `cart.html` | Quantity management, automatic PKR totals, empty state, and demo checkout modal |
| **About Us** | `about.html` | Brand story, mission, vision, and lifestyle photography |
| **Contact Us** | `contact.html` | Validated contact form, placeholder Peshawar contact info, WhatsApp button, and map embed |

---

## 🎨 Design System

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Primary Background** | `#FFFFFF` | Main page canvas & cards |
| **Secondary Background** | `#F8FAFC` | Subtle alternating sections & inputs |
| **Section Background** | `#F1F5F9` | Muted sections & badges |
| **Primary Text** | `#111827` | Headings & primary body copy |
| **Secondary Text** | `#64748B` | Descriptions & metadata |
| **Primary Brand** | `#F97316` | Main CTAs, active indicators & badges |
| **Secondary Accent** | `#2563EB` | Category tags & selected highlights |
| **Borders** | `#E2E8F0` | Card & input dividers |
| **Success** | `#16A34A` | Stock & validation confirmations |

**Typography**: `Plus Jakarta Sans` (Display / Headings) & `Inter` (Body), paired with **Font Awesome 6**.

---

## 🗂️ Project Structure

```text
technova/
├── index.html
├── shop.html
├── product.html
├── categories.html
├── wishlist.html
├── cart.html
├── about.html
├── contact.html
├── css/
│   ├── style.css           # CSS variables, typography & base layout
│   ├── animations.css      # Keyframes, scroll reveals & reduced-motion rules
│   ├── components.css      # Loader, glass navbar, cards, modals, toasts & footer
│   ├── pages.css           # Hero spotlight, shop, product details, cart & contact layouts
│   └── responsive.css      # Breakpoints for 1100px, 960px, 768px & 540px
├── js/
│   ├── products.js         # 16 demo products, 8 categories & sample testimonials
│   ├── cart.js             # localStorage cart state & PKR summary calculations
│   ├── wishlist.js         # localStorage wishlist state & heart icon sync
│   ├── filters.js          # Multi-criteria filtering & sorting engine
│   ├── shop.js             # Shop page controller, URL params & mobile filter drawer
│   ├── product-details.js  # Dynamic product view, gallery & specs rendering
│   ├── validation.js       # Newsletter & contact form validation
│   └── main.js             # Loader, hero spotlight, quick view, toasts & scroll reveals
├── assets/
│   └── images/
│       ├── banners/
│       ├── categories/
│       ├── customers/
│       ├── hero/
│       └── products/
└── README.md
```

---

## 🚀 Run Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/00tatheer00/ecommerce-test-project.git
   cd ecommerce-test-project
   ```

2. **Start a local static server** (recommended for clean relative routing):
   ```bash
   python -m http.server 8090
   ```
   Then open **http://localhost:8090/index.html** in your browser.

---

## ⚠️ Demo & Placeholder Notice

This project is a **frontend demonstration**:
- All prices (PKR), stock statuses, and customer reviews are **sample demo data**.
- Contact details (`+92 300 0000000`, `hello@technova-demo.pk`) are **editable placeholders**.
- Checkout and form submissions are **simulated client-side**—no real payments are processed and no data is sent to a backend server.
