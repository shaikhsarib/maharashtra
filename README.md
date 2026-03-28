# Crumb & Canvas | Premium Artisanal Cookies

A high-end scrollytelling e-commerce experience for an artisanal cookie brand, built with Next.js 14, Framer Motion, and HTML5 Canvas.

## Features

- **Apple-Style Scrollytelling**: Smooth 60fps HTML5 Canvas scroll-scrubbing animations (240 unique frames).
- **Interactive Flavor Navigation**: Progressively discover cookie varieties with seamless page transitions.
- **Complete Shopping Cart**: Persistent cart state (`localStorage`) with tax calculations and shipping logic.
- **Admin Analytics Dashboard**: Real-time sales metrics, revenue charts, and order tracking.
- **Fully Responsive**: Mobile-first premium design across all devices.
- **Brand Identity**: Warm tones, custom typography, and micro-animations.

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State**: React Context API
- **Icons**: Lucide React

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Assets**:
   Ensure you have place the 240 frame sequences in `public/images/{product-id}/ffout001.gif` to `ffout240.gif`.

## Build & Deployment

```bash
npm run build
```

The application is optimized for unoptimized image deployment as per project requirements (Next.js Image component `unoptimized: true`).

## Admin Panel

Access the dashboard at `/admin`. Note: Authentication is mocked for this demonstration.
