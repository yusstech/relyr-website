# Relyr Landing Page - App Mockup Requirements

## Overview
This document outlines all the app mockup images needed for the Relyr landing page, including specifications, dimensions, and design guidelines.

---

## General Specifications

### Device Frame
- **Device:** iPhone 14 Pro (or similar modern iPhone)
- **Frame Style:** Realistic device with bezels and notch
- **Perspective:** 15-20 degree 3D tilt (slight rotation on Y-axis)
- **Shadow:** Subtle drop shadow for depth
- **Background:** Transparent PNG with alpha channel

### Image Format
- **Format:** PNG with transparency
- **Resolution:** 2x or 3x for retina displays
- **Color Profile:** sRGB
- **Optimization:** Compress for web (use tools like TinyPNG)

### App UI Style
- **Color Palette:** Follow brand-color.md (90% black/white/gray, 5% Trust Blue, 5% contextual)
- **Typography:** Inter font family
- **Design System:** Clean, minimalist, modern
- **Trust Indicators:** Blue checkmarks, verified badges prominently displayed

---

## Required Mockup Images

### 1. Hero Section Mockup
**File:** `public/mockups/hero-browsing.png`

**Dimensions:** 1200px height × auto width (portrait)

**Screen to Show:** Car browsing/swipe feed

**Key Elements:**
- Main feed showing 1-2 car listings
- Car image (high quality)
- Price prominently displayed (₦3,500,000)
- Verification badge (✅ Verified Seller)
- Trust Blue accent color visible on CTAs
- Bottom navigation bar
- Top status bar with time, signal, battery

**Purpose:** Showcase the primary app experience - discovering verified cars

**Placement:** Right side of hero section, large and prominent

---

### 2. Car Detail Screen
**File:** `public/mockups/car-detail.png`

**Dimensions:** 800px height × auto width

**Screen to Show:** Individual car detail page

**Key Elements:**
- Large car photo gallery
- Car specifications (Year, Make, Model, Mileage)
- Price and financing option button
- Verified badges: ✅ Verified Seller, 💎 Relyr Certified, 📄 Documents Verified
- "Message Seller" and "Schedule Viewing" CTAs
- Seller rating and response time

**Purpose:** Show trust signals and complete car information

**Placement:** Features section for Cash Buyers

---

### 3. Financing Calculator Screen
**File:** `public/mockups/calculator.png`

**Dimensions:** 800px height × auto width

**Screen to Show:** Interactive financing calculator

**Key Elements:**
- Salary input slider (large and interactive-looking)
- Monthly salary input field (₦250,000)
- Car affordability result (large, blue text: ₦3,800,000)
- Monthly payment breakdown
- Comparison with Uber spending
- "Browse Cars in This Range" CTA button

**Purpose:** Demonstrate financing accessibility and calculations

**Placement:** Financing Calculator blue section (can show partial screen in glassmorphism card)

---

### 4. In-App Messaging Screen
**File:** `public/mockups/messaging.png`

**Dimensions:** 800px height × auto width

**Screen to Show:** Conversation with verified seller

**Key Elements:**
- Chat interface with seller
- Seller profile at top with verified badge
- Message bubbles (buyer and seller)
- Quick action buttons: "Schedule Viewing", "Make Offer"
- Seller response time indicator: "Usually responds in 1 hour"
- Professional, clean chat interface

**Purpose:** Show easy communication with verified sellers

**Placement:** Features section for Convenience Seekers

---

### 5. Trade-In Valuation Screen
**File:** `public/mockups/trade-in.png`

**Dimensions:** 800px height × auto width

**Screen to Show:** Trade-in valuation interface

**Key Elements:**
- Car photo upload area (showing uploaded car)
- Vehicle details form (Year, Make, Model, Condition)
- Instant valuation result card
- "Your 2015 Corolla is worth ₦2,800,000"
- "Apply This to Your Purchase" CTA button
- Market comparison data

**Purpose:** Demonstrate instant trade-in valuation feature

**Placement:** Upgraders section (Old Way vs Relyr Way)

---

### 6. Viewing Scheduler Screen
**File:** `public/mockups/scheduler.png`

**Dimensions:** 800px height × auto width

**Screen to Show:** Appointment booking calendar

**Key Elements:**
- Calendar view with available time slots
- Selected date and time highlighted in blue
- Location map preview
- "Book Mechanic Inspection" toggle option (₦10,000)
- Seller confirmation status
- "Confirm Viewing" CTA button

**Purpose:** Show convenient scheduling system

**Placement:** Features section for Convenience Seekers

---

### 7. Escrow Payment Screen
**File:** `public/mockups/escrow.png`

**Dimensions:** 800px height × auto width

**Screen to Show:** Secure payment interface

**Key Elements:**
- Payment amount (₦3,500,000)
- Escrow protection indicator (🔒 icon)
- "Money Protected Until Delivery" message
- Payment method selection
- Progress indicator showing escrow flow
- Trust Blue accent on security elements

**Purpose:** Demonstrate safe payment system

**Placement:** Features section for Cash Buyers

---

### 8. Search/Browse Screen
**File:** `public/mockups/search-filters.png`

**Dimensions:** 800px height × auto width

**Screen to Show:** Search with filters applied

**Key Elements:**
- Search bar at top
- Active filter chips (Price range, Make, Year, Location)
- "Verified Only" toggle ON
- Grid/list view of cars
- Filter results count
- Sort options

**Purpose:** Show discovery and filtering capabilities

**Placement:** Platform Differentiation section

---

### 9. App Store Preview (iPhone + Android)
**File:** `public/mockups/app-store-preview.png`

**Dimensions:** 1600px width × 900px height (landscape, side-by-side)

**Screen to Show:** Two phones showing different screens

**Left Phone (iPhone):** Browse feed
**Right Phone (Android):** Car detail screen

**Key Elements:**
- Both phones at slight angle
- Clean background (white or subtle gradient)
- App Store and Google Play badges below
- Cohesive composition

**Purpose:** Show cross-platform availability

**Placement:** Final CTA section with app download links

---

### 10. User Dashboard Screen (Optional)
**File:** `public/mockups/dashboard.png`

**Dimensions:** 800px height × auto width

**Screen to Show:** User dashboard after purchase

**Key Elements:**
- Owned car card with photo
- Maintenance tracking
- Car value tracker
- Community section preview
- Support access

**Purpose:** Show post-purchase support and ownership experience

**Placement:** Trust Signals or Testimonials section

---

## Design Guidelines for Mockup Creation

### Colors (from brand-color.md)
```
Primary: #0A0A0A (Black), #2D2D2D (Charcoal), #FFFFFF (White)
Accent: #2563EB (Trust Blue) - use for CTAs, links, badges
Success: #059669 (Green) - verified badges
Gray: #6B7280 (Slate Gray) - secondary text
```

### Typography
- Headlines: Inter Bold, 24-32px
- Body text: Inter Regular, 14-16px
- Buttons: Inter Semibold, 16px
- Captions: Inter Regular, 12-14px

### UI Elements
- **Buttons:** Rounded corners (8-12px border-radius), Trust Blue background
- **Cards:** White background, subtle shadow, 12px border-radius
- **Icons:** Outline style, 24px size, Trust Blue color
- **Badges:** Small pills with icons, appropriate contextual colors
- **Input Fields:** Light gray background, 8px border-radius

### Content Guidelines
- Use **Nigerian context**: Lagos, Abuja locations, Naira currency (₦)
- Car examples: Toyota Camry, Honda Accord, Lexus ES (popular in Nigeria)
- Price range: ₦2.5M - ₦5M for typical listings
- Names: Nigerian names (Tunde, Chidinma, Amaka, Emeka)
- Phone numbers: +234 format

### Trust & Safety Indicators
Every mockup should subtly showcase:
- ✅ Verified badges
- 💎 Certified indicators
- 🔒 Security/escrow symbols
- ⚡ Fast response badges
- Star ratings where applicable

---

## Mockup Integration Plan

### Positioning on Landing Page

1. **Hero Section** - `hero-browsing.png` (large, right side, 3D tilt)
2. **Cash Buyers** - `car-detail.png`, `escrow.png` (floating, staggered)
3. **Financing** - `calculator.png` (glassmorphism card overlay)
4. **Upgraders** - `trade-in.png` (side-by-side comparison)
5. **Convenience** - `messaging.png`, `scheduler.png` (grid layout)
6. **Trust Signals** - Small badge previews from multiple screens
7. **Final CTA** - `app-store-preview.png` (full-width, prominent)

### Animation Recommendations
- Fade in on scroll (Intersection Observer)
- Slight parallax effect (slower than scroll speed)
- Hover: subtle scale up (1.02x) with increased shadow
- Stagger animation for multiple mockups in same section

---

## Placeholder Images (Temporary)

Until real mockups are created, use:
- Colored rectangles matching iPhone dimensions
- Text labels indicating screen purpose
- SVG placeholder with iPhone outline

**Temporary files in:** `/public/mockups/placeholder-*.svg`

---

## Tools & Resources

### Design Tools
- **Figma**: For creating UI designs
- **Sketch**: Alternative design tool
- **Adobe XD**: Alternative design tool

### Mockup Generators
- [Mockuuups Studio](https://mockuuups.studio) - Device mockups
- [Smartmockups](https://smartmockups.com) - Online mockup generator
- [Shots](https://shots.so) - Device frame generator

### Device Frames
- [Facebook Design Resources](https://facebook.design/devices) - Free device frames
- [Mockup World](https://www.mockupworld.co) - Free mockup templates

### Optimization
- [TinyPNG](https://tinypng.com) - Image compression
- [Squoosh](https://squoosh.app) - Image optimization

---

## Next Steps

1. **Design Phase:** Create app UI designs in Figma/Sketch
2. **Screen Selection:** Export specific screens listed above
3. **Mockup Generation:** Add device frames and 3D perspective
4. **Optimization:** Compress images for web
5. **Integration:** Replace placeholder images in landing page components
6. **Testing:** Verify mockups look good on all screen sizes

---

## Questions or Issues?

Contact the development team if you need:
- Specific dimensions adjusted
- Additional screens documented
- Clarification on any requirements
- Technical assistance with image formats
