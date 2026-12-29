/* ==========================================================================
   TechNova — Demo Product Catalog & Categories
   All prices are sample demo prices in PKR for frontend demonstration.
   ========================================================================== */

const TECHNOVA_CATEGORIES = [
  {
    id: 'laptops',
    name: 'Laptops & Computers',
    description: 'Ultrabooks, business laptops, and developer workstations.',
    image: 'assets/images/products/apple-macbook-pro-14-inch-space-grey.webp',
    isCover: false
  },
  {
    id: 'smartphones',
    name: 'Smartphones',
    description: 'Flagship and everyday 5G smartphones with crisp displays.',
    image: 'assets/images/products/iphone-13-pro.webp',
    isCover: false
  },
  {
    id: 'gaming',
    name: 'Gaming Accessories',
    description: 'Mechanical keyboards, precision mice, and RGB desk gear.',
    image: 'assets/images/products/mechanical-keyboard.jpg',
    isCover: true
  },
  {
    id: 'audio',
    name: 'Headphones & Audio',
    description: 'Active noise-canceling headphones and wireless earbuds.',
    image: 'assets/images/products/sony-headphones-1.jpg',
    isCover: true
  },
  {
    id: 'smartwatches',
    name: 'Smart Watches',
    description: 'Fitness tracking, notifications, and sleek wearable tech.',
    image: 'assets/images/products/apple-watch-series-4-gold.webp',
    isCover: false
  },
  {
    id: 'peripherals',
    name: 'Keyboards & Mouse',
    description: 'Ergonomic wireless mice and tactile productivity keyboards.',
    image: 'assets/images/products/logitech-mouse.jpg',
    isCover: true
  },
  {
    id: 'networking',
    name: 'Networking Devices',
    description: 'High-speed Wi-Fi 6 routers, mesh systems, and smart hubs.',
    image: 'assets/images/products/wifi-router.jpg',
    isCover: true
  },
  {
    id: 'accessories',
    name: 'Computer Accessories',
    description: 'Chargers, MagSafe battery packs, hubs, and desk essentials.',
    image: 'assets/images/categories/cat-accessories.jpg',
    isCover: true
  }
];

const TECHNOVA_PRODUCTS = [
  {
    id: 'hp-elitebook-840-g8',
    sku: 'TN-LAP-840G8',
    title: 'HP EliteBook 840 G8',
    brand: 'HP',
    category: 'Laptops & Computers',
    categorySlug: 'laptops',
    price: 165000,
    originalPrice: 189000,
    discount: 13,
    rating: 4.8,
    reviewsCount: 42,
    inStock: true,
    isTrending: true,
    isBestSeller: true,
    isDeal: true,
    isNew: false,
    images: [
      'assets/images/products/huawei-matebook-x-pro.webp',
      'assets/images/products/huawei-matebook-x-pro-1.webp',
      'assets/images/products/huawei-matebook-x-pro-2.webp'
    ],
    description: 'Sleek aluminum business ultrabook built for university students, software developers, and professionals in Peshawar. Features a crisp 14-inch Full HD anti-glare display and all-day battery life.',
    specs: {
      Processor: 'Intel Core i5 11th Gen (4.2 GHz)',
      Memory: '16 GB DDR4 RAM',
      Storage: '512 GB NVMe PCIe SSD',
      Display: '14" FHD IPS Anti-Glare',
      Weight: '1.32 kg'
    }
  },
  {
    id: 'dell-latitude-7420',
    sku: 'TN-LAP-7420',
    title: 'Dell Latitude 7420',
    brand: 'Dell',
    category: 'Laptops & Computers',
    categorySlug: 'laptops',
    price: 178000,
    originalPrice: 205000,
    discount: 13,
    rating: 4.7,
    reviewsCount: 31,
    inStock: true,
    isTrending: true,
    isBestSeller: false,
    isDeal: true,
    isNew: true,
    images: [
      'assets/images/products/new-dell-xps-13-9300-laptop.webp',
      'assets/images/products/new-dell-xps-13-9300-laptop-1.webp',
      'assets/images/products/new-dell-xps-13-9300-laptop-2.webp'
    ],
    description: 'Compact enterprise-grade laptop with carbon-fiber finish, Thunderbolt 4 connectivity, and fast-charging battery for uninterrupted coding and office workflows.',
    specs: {
      Processor: 'Intel Core i7 11th Gen',
      Memory: '16 GB LPDDR4x',
      Storage: '512 GB NVMe SSD',
      Display: '14" FHD ComfortView Plus',
      Ports: '2x Thunderbolt 4, HDMI 2.0, USB-A'
    }
  },
  {
    id: 'apple-macbook-air-m1',
    sku: 'TN-APL-M1AIR',
    title: 'Apple MacBook Air M1',
    brand: 'Apple',
    category: 'Laptops & Computers',
    categorySlug: 'laptops',
    price: 235000,
    originalPrice: 265000,
    discount: 11,
    rating: 4.9,
    reviewsCount: 86,
    inStock: true,
    isTrending: true,
    isBestSeller: true,
    isDeal: true,
    isNew: false,
    images: [
      'assets/images/products/apple-macbook-pro-14-inch-space-grey.webp',
      'assets/images/products/apple-macbook-pro-14-inch-space-grey-1.webp',
      'assets/images/products/apple-macbook-pro-14-inch-space-grey-2.webp'
    ],
    description: 'Silent fanless design powered by Apple Silicon M1. Delivers extraordinary speed for development, creative editing, and everyday multitasking with Retina display clarity.',
    specs: {
      Chip: 'Apple M1 8-Core CPU / 7-Core GPU',
      Memory: '8 GB Unified Memory',
      Storage: '256 GB SSD',
      Display: '13.3" Retina True Tone',
      Battery: 'Up to 18 Hours (Demo Spec)'
    }
  },
  {
    id: 'logitech-mx-master-mouse',
    sku: 'TN-LOG-MXM3',
    title: 'Logitech MX Master Mouse',
    brand: 'Logitech',
    category: 'Keyboards & Mouse',
    categorySlug: 'peripherals',
    price: 24500,
    originalPrice: 28500,
    discount: 14,
    rating: 4.9,
    reviewsCount: 54,
    inStock: true,
    isTrending: true,
    isBestSeller: true,
    isDeal: false,
    isNew: false,
    images: [
      'assets/images/products/logitech-mouse.jpg'
    ],
    description: 'Ergonomic wireless productivity mouse featuring MagSpeed electromagnetic scrolling, multi-device Flow pairing, and USB-C quick charging.',
    specs: {
      Sensor: '8000 DPI Darkfield High Precision',
      Connectivity: 'Bluetooth Low Energy / Logi Bolt',
      Battery: 'USB-C Rechargeable',
      Buttons: '7 Customizable Buttons'
    }
  },
  {
    id: 'sony-wireless-headphones',
    sku: 'TN-SNY-WH1000',
    title: 'Sony Wireless Headphones',
    brand: 'Sony',
    category: 'Headphones & Audio',
    categorySlug: 'audio',
    price: 78000,
    originalPrice: 89000,
    discount: 12,
    rating: 4.8,
    reviewsCount: 63,
    inStock: true,
    isTrending: true,
    isBestSeller: true,
    isDeal: true,
    isNew: true,
    images: [
      'assets/images/products/sony-headphones-1.jpg',
      'assets/images/products/sony-headphones-2.jpg'
    ],
    description: 'Industry-leading active noise cancellation paired with crystal-clear studio audio, multipoint Bluetooth, and plush all-day ear cushions.',
    specs: {
      Driver: '30mm Precision Audio Driver',
      ANC: 'Dual-Processor Noise Canceling',
      Battery: 'Up to 30 Hours Playback',
      Charging: 'USB-C Fast Charge'
    }
  },
  {
    id: 'mechanical-gaming-keyboard',
    sku: 'TN-GAM-MK87',
    title: 'Mechanical Gaming Keyboard',
    brand: 'TechNova Gear',
    category: 'Gaming Accessories',
    categorySlug: 'gaming',
    price: 14500,
    originalPrice: 17500,
    discount: 17,
    rating: 4.7,
    reviewsCount: 49,
    inStock: true,
    isTrending: true,
    isBestSeller: false,
    isDeal: true,
    isNew: true,
    images: [
      'assets/images/products/mechanical-keyboard.jpg'
    ],
    description: 'Compact 87-key tenkeyless mechanical keyboard with hot-swappable tactile switches, PBT keycaps, and customizable per-key RGB backlighting.',
    specs: {
      Layout: 'TKL (87 Keys)',
      Switches: 'Hot-Swappable Tactile Mechanical',
      Backlight: '16.8M RGB Lighting',
      Cable: 'Detachable Braided USB-C'
    }
  },
  {
    id: 'samsung-galaxy-buds',
    sku: 'TN-SAM-BUDS2',
    title: 'Samsung Galaxy Buds',
    brand: 'Samsung',
    category: 'Headphones & Audio',
    categorySlug: 'audio',
    price: 26500,
    originalPrice: 31000,
    discount: 15,
    rating: 4.6,
    reviewsCount: 38,
    inStock: true,
    isTrending: true,
    isBestSeller: false,
    isDeal: false,
    isNew: false,
    images: [
      'assets/images/products/apple-airpods.webp',
      'assets/images/products/apple-airpods-1.webp',
      'assets/images/products/apple-airpods-2.webp'
    ],
    description: 'Featherweight true wireless earbuds with dynamic two-way speakers, active noise canceling, and a pocket-sized wireless charging case.',
    specs: {
      Audio: '2-Way Dynamic Speakers',
      ANC: 'Active Noise Cancellation',
      WaterResistance: 'IPX2 Splash Resistant',
      Case: 'USB-C & Qi Wireless Charging'
    }
  },
  {
    id: 'smart-watch-pro',
    sku: 'TN-WCH-PRO4',
    title: 'Smart Watch Series Pro',
    brand: 'Apple',
    category: 'Smart Watches',
    categorySlug: 'smartwatches',
    price: 54000,
    originalPrice: 62000,
    discount: 13,
    rating: 4.8,
    reviewsCount: 44,
    inStock: true,
    isTrending: true,
    isBestSeller: false,
    isDeal: true,
    isNew: true,
    images: [
      'assets/images/products/apple-watch-series-4-gold.webp',
      'assets/images/products/apple-watch-series-4-gold-1.webp',
      'assets/images/products/smartwatch-lifestyle.jpg'
    ],
    description: 'Edge-to-edge OLED smartwatch with heart-rate monitoring, workout tracking, and seamless call and message alerts on your wrist.',
    specs: {
      Display: 'Always-On Retina OLED',
      Sensors: 'Optical Heart Rate, Accelerometer',
      WaterResistance: '50 Meters',
      Strap: 'Interchangeable Fluoroelastomer'
    }
  },
  {
    id: 'iphone-13-pro',
    sku: 'TN-PHN-IP13P',
    title: 'Apple iPhone 13 Pro',
    brand: 'Apple',
    category: 'Smartphones',
    categorySlug: 'smartphones',
    price: 215000,
    originalPrice: 238000,
    discount: 10,
    rating: 4.9,
    reviewsCount: 71,
    inStock: true,
    isTrending: false,
    isBestSeller: true,
    isDeal: true,
    isNew: false,
    images: [
      'assets/images/products/iphone-13-pro.webp',
      'assets/images/products/iphone-13-pro-1.webp',
      'assets/images/products/iphone-13-pro-2.webp'
    ],
    description: 'ProMotion 120Hz Super Retina XDR display, A15 Bionic performance, and triple-lens Pro camera system in surgical-grade stainless steel.',
    specs: {
      Display: '6.1" Super Retina XDR 120Hz',
      Chip: 'A15 Bionic',
      Storage: '128 GB',
      Camera: 'Triple 12MP Pro System'
    }
  },
  {
    id: 'samsung-galaxy-s10',
    sku: 'TN-PHN-SGS10',
    title: 'Samsung Galaxy S10',
    brand: 'Samsung',
    category: 'Smartphones',
    categorySlug: 'smartphones',
    price: 82000,
    originalPrice: 95000,
    discount: 14,
    rating: 4.5,
    reviewsCount: 29,
    inStock: true,
    isTrending: false,
    isBestSeller: false,
    isDeal: true,
    isNew: false,
    images: [
      'assets/images/products/samsung-galaxy-s10.webp',
      'assets/images/products/samsung-galaxy-s10-1.webp',
      'assets/images/products/samsung-galaxy-s10-2.webp'
    ],
    description: 'Dynamic AMOLED Infinity-O display with ultrasonic fingerprint sensor, wireless power share, and ultra-wide triple camera.',
    specs: {
      Display: '6.1" Dynamic AMOLED QHD+',
      Memory: '8 GB RAM',
      Storage: '128 GB',
      Battery: '3400 mAh Fast Charging'
    }
  },
  {
    id: 'asus-zenbook-pro',
    sku: 'TN-LAP-ZENP',
    title: 'Asus ZenBook Pro Dual',
    brand: 'Asus',
    category: 'Laptops & Computers',
    categorySlug: 'laptops',
    price: 345000,
    originalPrice: 380000,
    discount: 9,
    rating: 4.8,
    reviewsCount: 19,
    inStock: true,
    isTrending: false,
    isBestSeller: false,
    isNew: true,
    isDeal: false,
    images: [
      'assets/images/products/asus-zenbook-pro-dual-screen-laptop.webp',
      'assets/images/products/asus-zenbook-pro-dual-screen-laptop-1.webp',
      'assets/images/products/asus-zenbook-pro-dual-screen-laptop-2.webp'
    ],
    description: 'Creator powerhouse featuring a 4K OLED main display and secondary ScreenPad Plus for video timelines, code terminals, and multitasking.',
    specs: {
      Processor: 'Intel Core i7 H-Series',
      Memory: '16 GB RAM',
      Storage: '1 TB NVMe SSD',
      Display: '15.6" 4K OLED + ScreenPad Plus'
    }
  },
  {
    id: 'airpods-max-silver',
    sku: 'TN-AUD-APM',
    title: 'AirPods Max Studio Silver',
    brand: 'Apple',
    category: 'Headphones & Audio',
    categorySlug: 'audio',
    price: 138000,
    originalPrice: 152000,
    discount: 9,
    rating: 4.9,
    reviewsCount: 25,
    inStock: true,
    isTrending: false,
    isBestSeller: false,
    isNew: false,
    images: [
      'assets/images/products/apple-airpods-max-silver.webp',
      'assets/images/products/apple-airpods-max-silver-1.webp'
    ],
    description: 'High-fidelity over-ear headphones engineered with anodized aluminum cups, breathable knit mesh canopy, and spatial audio.',
    specs: {
      Audio: 'Custom Acoustic Driver + H1 Chip',
      ANC: 'Pro-level Active Noise Cancellation',
      Battery: '20 Hours Listening Time',
      Weight: '384.8 g'
    }
  },
  {
    id: 'wifi-6-gigabit-router',
    sku: 'TN-NET-AX3000',
    title: 'AX3000 Dual-Band Wi-Fi 6 Router',
    brand: 'TP-Link',
    category: 'Networking Devices',
    categorySlug: 'networking',
    price: 18500,
    originalPrice: 22000,
    discount: 16,
    rating: 4.7,
    reviewsCount: 34,
    inStock: true,
    isTrending: false,
    isBestSeller: false,
    isDeal: true,
    isNew: true,
    images: [
      'assets/images/products/wifi-router.jpg'
    ],
    description: 'Next-gen Wi-Fi 6 gigabit router designed for lag-free gaming, 4K streaming, and multi-device home or hostel networks.',
    specs: {
      Speed: 'Up to 3000 Mbps Dual-Band',
      Antennas: '4x High-Gain External Antennas',
      Ports: '1x Gigabit WAN, 4x Gigabit LAN',
      Standard: 'IEEE 802.11ax (Wi-Fi 6)'
    }
  },
  {
    id: 'magsafe-battery-pack',
    sku: 'TN-ACC-MSBP',
    title: 'MagSafe Portable Power Pack',
    brand: 'Apple',
    category: 'Computer Accessories',
    categorySlug: 'accessories',
    price: 19500,
    originalPrice: 23000,
    discount: 15,
    rating: 4.6,
    reviewsCount: 22,
    inStock: true,
    isTrending: false,
    isBestSeller: false,
    isDeal: false,
    isNew: false,
    images: [
      'assets/images/products/apple-magsafe-battery-pack.webp',
      'assets/images/products/apple-magsafe-battery-pack-1.webp',
      'assets/images/products/apple-magsafe-battery-pack-2.webp'
    ],
    description: 'Snap-on magnetic wireless battery pack for effortless on-the-go top-ups without bulky cables.',
    specs: {
      Attachment: 'Magnetic MagSafe Snap',
      Charging: 'Up to 15W Wired / 7.5W Wireless',
      Port: 'Lightning / USB-C Pass-through'
    }
  },
  {
    id: 'homepod-mini-hub',
    sku: 'TN-NET-HPM',
    title: 'HomePod Mini Smart Hub',
    brand: 'Apple',
    category: 'Networking Devices',
    categorySlug: 'networking',
    price: 27500,
    originalPrice: 31000,
    discount: 11,
    rating: 4.7,
    reviewsCount: 18,
    inStock: false,
    isTrending: false,
    isBestSeller: false,
    isDeal: false,
    isNew: false,
    images: [
      'assets/images/products/apple-homepod-mini-cosmic-grey.webp',
      'assets/images/products/apple-homepod-mini-cosmic-grey-1.webp'
    ],
    description: 'Compact 360-degree smart speaker and Thread border router that fills your desk or room with rich, balanced sound.',
    specs: {
      Audio: '360-Degree Acoustic Waveguide',
      Connectivity: 'Wi-Fi 802.11n, Bluetooth 5.0, Thread',
      Dimensions: '84.3 mm Height'
    }
  },
  {
    id: 'wireless-charging-pad',
    sku: 'TN-ACC-WCP3',
    title: '3-in-1 Wireless Charging Pad',
    brand: 'TechNova Gear',
    category: 'Computer Accessories',
    categorySlug: 'accessories',
    price: 11500,
    originalPrice: 14000,
    discount: 18,
    rating: 4.5,
    reviewsCount: 27,
    inStock: true,
    isTrending: false,
    isBestSeller: false,
    isDeal: true,
    isNew: true,
    images: [
      'assets/images/products/apple-airpower-wireless-charger.webp',
      'assets/images/products/apple-airpower-wireless-charger-1.webp'
    ],
    description: 'Minimalist multi-device Qi charging mat capable of powering your smartphone, earbuds, and smartwatch simultaneously.',
    specs: {
      Output: '15W Fast Qi Wireless',
      Compatibility: 'iOS & Android Qi Devices',
      Surface: 'Anti-Slip Matte Finish'
    }
  }
];

const TECHNOVA_TESTIMONIALS = [
  {
    name: 'Hamza Afridi',
    role: 'BSCS Student, University of Peshawar (Sample)',
    rating: 5,
    avatar: 'assets/images/customers/customer-1.jpg',
    quote: 'Clean layout and super easy to compare laptop specs and demo PKR pricing. The wishlist and cart flow feels just like an international electronics store.'
  },
  {
    name: 'Ayesha Khan',
    role: 'Frontend Developer, Hayatabad (Sample)',
    rating: 5,
    avatar: 'assets/images/customers/customer-2.jpg',
    quote: 'I loved browsing the mechanical keyboards and Sony headphones here. The product gallery and quick view modal make finding the right gear effortless.'
  },
  {
    name: 'Bilal Ahmad',
    role: 'IT Consultant, Saddar Peshawar (Sample)',
    rating: 5,
    avatar: 'assets/images/customers/customer-3.jpg',
    quote: 'Finally a Peshawar-focused tech storefront design that looks modern, fast, and clutter-free on both desktop and mobile.'
  },
  {
    name: 'Sanaullah Tariq',
    role: 'UI/UX Enthusiast, Peshawar (Sample)',
    rating: 4,
    avatar: 'assets/images/customers/customer-4.jpg',
    quote: 'The white theme with orange accents looks crisp and premium. Filtering by brand and price range works smoothly without any lag.'
  }
];

window.TECHNOVA_DATA = {
  categories: TECHNOVA_CATEGORIES,
  products: TECHNOVA_PRODUCTS,
  testimonials: TECHNOVA_TESTIMONIALS
};
