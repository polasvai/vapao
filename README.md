# ভাপাও (Vapao) — Bhapa Pitha Delivery App

A responsive mobile-first & PC browser food delivery PWA for Bangladesh, built with React, Tailwind CSS, Lucide Icons, Express, and SQLite (`node:sqlite`), specializing in **Ready-to-Eat hot Bhapa Pitha** and **Ready-to-Cook DIY Bhapa Pitha Kits**.

## Features
- **Bilingual UI:** Bangla (default, with Bengali numeral formatting) & English toggle, BDT (`৳`) pricing.
- **Ready-to-Eat & Ready-to-Cook:** Quantity/size variants (`2/4/6/Family Box` and `Mini 4–5 / Family 10–12 / Utshob 20–25`), optional add-ons, and a collapsible 3-step **"How to Make (বানানোর নিয়ম)"** guide on DIY kits.
- **Cart, Checkout & Live Tracking:** Delivery slot selection, SQLite-validated promo codes (`SHIT20`, `VAPAO50`, `GUR100`), COD / bKash / Nagad payment options, 4-step live order tracker, saved addresses, and 1-tap Re-order.
- **Admin Dashboard:** Manage incoming orders, update order status, and manage Ready-to-Cook package stock backed by SQLite.
- **PWA Ready:** Includes `manifest.webmanifest` and `sw.js`.

## Getting Started

Requires **Node.js 22+** (for built-in `node:sqlite`).

```bash
npm install
npm run dev
```

- Frontend (Vite): `http://localhost:5173`
- Backend API (Express + SQLite): `http://localhost:3001`
