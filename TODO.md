# Escape Plan - Master Todo List

Based on the High-Level Specification provided. This document tracks the implementation status of features across Frontend, Backend, and Admin systems.

## 1. Frontend (Next.js 16) - "The Escaper"

### **Authentication**
- [x] **Login/Register Page:** Implement UI for Email & Google Auth. (Implemented in `/login` and `/register`)
- [x] **Profile Page:** Form to save/update WhatsApp number. (Implemented in `/profile`)

### **Discovery & Exploration**
- [x] **Search Bar:**
    - [x] Implementation of Location search.
    - [x] Date Range Picker (Synced with availability).
    - [x] Guest count input. (Implemented in `FilterBar.tsx`)
- [x] **Filters (Sidebar/Modal):**
    - [x] **Vibe Filter:** Implemented via Sheet sidebar.
    - [x] **Facility Filter:** Implemented via Sheet sidebar.
- [x] **Glamping Detail Page (PDP):**
    - [x] **Image Gallery:** Grid layout implemented.
    - [x] **Access Info Badge:** Basic placeholder implemented in `GlampingCard`.
    - [x] **Weather Widget:** Fetch & display weather forecast for the location.
    - [x] **Unit Selection:** UI to choose between different unit types (e.g., VIP vs Regular).
    - [x] **Availability Calendar:** Integrated into `BookingWidget` via `DateRangePicker`.

### **Booking & Payment**
- [x] **Booking Summary:** Real-time price calculation implemented in `BookingWidget`.
- [x] **Midtrans Integration:**
    - [x] Handle Snap Popup trigger. (Implemented in `BookingWidget`)
    - [x] Payment Success Page/Modal. (Implemented in `/booking/success`)
    - [ ] Payment Failed/Pending Handling.

### **Partner Dashboard (Client-Side)**
- [x] **Dashboard Layout:** Dedicated layout for `/partner/*`. (Implemented in `src/app/partner/layout.tsx`)
- [x] **Glamping Management:** Forms to Create/Update Glamping details & photos. (Create implemented in `/partner/glampings/create`)
- [ ] **Unit Management:** Interface to set stock counts per unit type.
- [x] **Calendar Manager:**
    - [x] Visual Calendar for Partners. (Implemented in `src/app/partner/calendar/page.tsx`)
    - [x] Click-to-block functionality (Manual Block).
    - [ ] View upcoming bookings.
- [ ] **Check-in System:** List of today's arrivals with a "Check In" action button.
- [ ] **Financials:** Simple chart/table showing monthly income and withdrawal status.

User Dashboard (My Escape)
[ ] My Bookings Page:

[ ] List booking cards (Show status badge: Paid/Pending/Cancelled).

[ ] Action buttons: "Pay Now" (if pending), "View Ticket", "Write Review".

[ ] Ticket Detail View:

[ ] Show Maps Location again (biar gampang navigasi pas hari H).

[ ] Show Host Contact (WA Button).

[ ] Review Submission:

[ ] Modal form with Star Rating & Text Area.

[ ] Image Upload for review (integrasi ke endpoint upload).

Glamping Detail (UX Upgrades)
[ ] Review Section: Display rating summary (e.g., "4.8/5 from 20 reviews") and list of comments.

[ ] Access Info Visualization: Jangan cuma teks. Kasih Icon:

🚗 City Car Friendly (Green)

🚙 SUV Recommended (Yellow)

🏍️ Motor/Jeep Only (Red) -> Ini penting banget biar user gak marah kalau mobilnya nyangkut.

Partner Dashboard (Financial & Settings)
[ ] Payout Request:

[ ] Button to request withdrawal.

[ ] History table of withdrawals (Pending/Transferred).

[ ] Bank Account Setup: Form to input Bank Name & Number (Linked to Partner Profile).

SEO & Performance (Next.js Specific)
[ ] Metadata (SEO): Dynamic Title & Description for each Glamping Detail page (generateMetadata).

[ ] Open Graph (OG) Images: Biar kalau link dishare di WA/Twitter, gambarnya muncul cakep (bisa pake vercel/og).

[ ] Loading Skeletons: Pastikan GlampingCard dan Dashboard punya loading state yang rapi (Shadcn punya komponen Skeleton).