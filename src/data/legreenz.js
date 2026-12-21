// Edit this file to update the LeGreenz website URL, metadata, or screenshots.
// Place screenshot image files inside: portfolio/public/screenshots/legreenz/

export const LEGREENZ_PROJECT = {
  slug: 'legreenz',
  shortName: 'LeGreenz',
  name: 'LeGreenz — Omnichannel Restaurant POS, Self-Service Kiosk & ERP',
  eyebrow: 'case study · Production since Jan 2024',
  tagline:
    'An omnichannel restaurant platform combining a 4-language self-service ordering kiosk, real-time cashier POS & kitchen display, e-commerce storefront, loyalty & prepaid subscription wallets, and a full inventory and financial ERP — built with Laravel 10 and MySQL.',

  // Add a public website URL here if you want a live site button on the card & case study:
  websiteUrl: '',
  websiteLabel: 'Visit ordering site ↗',

  meta: [
    { label: 'Delivery', value: 'Solo End-to-End · Active since 2024' },
    { label: 'Backend', value: 'Laravel 10 · PHP 8.1+ · Sanctum · MySQL' },
    { label: 'Frontend', value: 'Blade · ES6+ JS · jQuery · Bootstrap 5' },
    { label: 'Hardware & Print', value: 'ESC/POS Thermal · QR Code · DataTables' },
  ],

  accessNote:
    'Note: LeGreenz runs in daily in-store production across kiosks, cashier stations, kitchen displays, and back-office management. This walkthrough documents the modules, real-time sync architecture, and screens.',

  architecture: [
    {
      title: '4-Language Self-Service Kiosk & Delta-Sync Caching',
      detail:
        'Full-screen touch kiosk with promotional attract slides and dine-in / takeaway / delivery selection. Supports FR, EN, ES, and Arabic with automatic RTL layout switching, multi-step custom meal builders, ingredient exclusions/additions, smart upsells, and versioned incremental menu delta-sync caching.',
    },
    {
      title: 'Real-Time Cashier POS & Shift Reconciliation',
      detail:
        'Fingerprint-based polling synchronizes incoming orders cleanly across terminals. Includes batch validation, inline order editing, driver assignment, configurable business-day boundaries, opening/closing drawer counts, and cash/bank/subscription payment breakdowns.',
    },
    {
      title: 'ESC/POS Thermal Printing, KDS & Customer Status Board',
      detail:
        'Client-side and backend ESC/POS thermal receipt printing with QR codes and custom TVA headers, paired with a color-coded Kitchen Display System (Dine-in, Takeaway, Delivery, Call & Collect) and a live In-Progress vs. Ready customer waiting screen.',
    },
    {
      title: 'E-Commerce Storefront, Loyalty & Prepaid Wallets',
      detail:
        'Multi-language online ordering storefront with customer accounts, cart sync, and moderated reviews — backed by phone-number loyalty point accrual/redemption, prepaid client subscription wallets linked to cash/bank registers, and promo code validation.',
    },
    {
      title: 'Inventory, Suppliers, Nutrition & Financial ERP',
      detail:
        'Centralized menu & nutrition engine (ingredient-level calories and protein with automatic dish recalculation) alongside supplier management, purchase invoices, returns, payments, manual stock adjustments, cash registers, and bank accounts.',
    },
    {
      title: '6-Role RBAC & Sales Analytics Dashboard',
      detail:
        'Custom middleware enforcing permissions across 6 operational roles (master, admin, manager, cashier, kitchen, kiosk), paired with interactive daily/monthly/yearly revenue (CA) charts, cancellation tracking, dish popularity comparisons, and Excel/PDF DataTables exports.',
    },
  ],

  // Drop your screenshots into `public/screenshots/legreenz/` matching these filenames
  // (or update `image` to match your filenames).
  screenshots: [
    {
      id: 'kiosk',
      role: 'Self-Service Kiosk · 4 Languages + RTL',
      title: 'Touch Kiosk, Custom Meal Builder & Multi-Language UI',
      caption:
        'Promotional attract screen, dine-in/takeaway selection, 4-language switching (FR/EN/ES/AR with RTL), ingredient customization, and upsell prompts.',
      image: 'screenshots/legreenz/01-kiosk.png',
    },
    {
      id: 'pos-print',
      role: 'Cashier POS · Shifts & ESC/POS',
      title: 'Real-Time Cashier Terminal, Shift Drawer & Thermal Receipt Printing',
      caption:
        'Fingerprint-polled order queue, inline edits, subscription/cash/bank payments, shift cash drawer reconciliation, and ESC/POS receipt + QR output.',
      image: 'screenshots/legreenz/02-cashier-pos.png',
    },
    {
      id: 'kds-display',
      role: 'Kitchen Display & Waiting Screen',
      title: 'Color-Coded Kitchen Queue & Live Customer Status Board',
      caption:
        'Service-mode color coding, kitchen customization notes, cooking/ready transitions, and real-time customer waiting display.',
      image: 'screenshots/legreenz/03-kds-and-display.png',
    },
    {
      id: 'web-loyalty',
      role: 'Online Storefront & Loyalty',
      title: 'Multi-Language Web Ordering, Loyalty Points & Prepaid Subscriptions',
      caption:
        'Localized menu and cart experience with customer profiles, phone-based loyalty rewards, prepaid wallet ledgers, and promo codes.',
      image: 'screenshots/legreenz/04-storefront-loyalty.png',
    },
    {
      id: 'erp-analytics',
      role: 'Back-Office ERP & Analytics',
      title: 'Inventory, Suppliers, Nutrition Tracking & Revenue (CA) Analytics',
      caption:
        'Ingredient calorie/protein tracking, supplier invoices and cash/bank registers, 6-role RBAC, and interactive sales/channel analytics.',
      image: 'screenshots/legreenz/05-erp-analytics.png',
    },
  ],
}
