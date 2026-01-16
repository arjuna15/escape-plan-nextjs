# Escape Plan - Backend Implementation Checklist (Laravel 12)

This document focuses on the technical implementation details for the Backend API.

## 1. Database & Models (Migration Strategy)

### **Core Tables**
- [ ] **users**
    - `id`, `name`, `email`, `password`, `google_id`, `phone` (WA), `role` (`customer`, `partner`, `admin`), `kyc_status`.
- [ ] **glampings**
    - `id`, `partner_id`, `name`, `slug`, `description`, `address`, `latitude`, `longitude`, `access_type` (enum: `city_car`, `suv_only`, `motor_only`), `vibe` (json/array), `is_active`.
- [ ] **glamping_images**
    - `id`, `glamping_id`, `path`, `is_thumbnail`.
- [ ] **facilities** & **glamping_facilities** (Pivot)
    - Standardized list of facilities (WiFi, BBQ, etc).
- [ ] **units**
    - `id`, `glamping_id`, `name` (e.g., "VIP Tent"), `description`, `price_per_night`, `stock_quantity` (e.g., 5).
- [ ] **bookings**
    - `id`, `user_id`, `unit_id`, `check_in` (date), `check_out` (date), `total_price`, `service_fee`, `snap_token`, `payment_status` (`pending`, `paid`, `expired`, `cancelled`), `check_in_status` (`pending`, `checked_in`).
- [ ] **availability_blocks**
    - `id`, `unit_id`, `date`, `quantity_blocked` (default 1 or all?), `reason`, `created_by` (partner_id).
- [ ] **partner_wallets**
    - `id`, `partner_id`, `balance`.
- [ ] **wallet_transactions**
    - `id`, `wallet_id`, `booking_id` (nullable), `amount` (+/-), `type` (`booking_revenue`, `withdrawal`, `refund`), `status`.

## 2. API Routes & Controllers

### **Auth (Sanctum)**
- [ ] `POST /auth/register`
- [ ] `POST /auth/login`
- [ ] `POST /auth/google` (Socialite)
- [ ] `GET /auth/me`

### **Public (Discovery)**
- [ ] `GET /glampings`
    - Logic: Filter by Location (Haversine/Like), Date Availability (Complex Query), Vibe, Facilities.
- [ ] `GET /glampings/{slug}`
    - Return relations: `images`, `units`, `facilities`.
- [ ] `GET /weather/{lat}/{lng}` (Proxy to OpenWeather/BMKG).

### **Booking Logic (The Core)**
- [ ] `POST /bookings/check-availability`
    - Input: `unit_id`, `dates`.
    - Logic: `Total Stock` - `Count(Bookings where status=PAID/PENDING on dates)` - `Count(Blocks on dates)` > 0?
- [ ] `POST /bookings`
    - **Atomic Transaction**:
        1. Lock Unit row? Or Optimistic Locking.
        2. Re-verify Availability.
        3. Create Booking (Pending).
        4. Call Midtrans Snap API.
        5. Return Snap Token.

### **Partner Module**
- [ ] `GET /partner/dashboard/stats` (Income, Active Bookings).
- [ ] `GET /partner/calendar`
    - Return merged events: Bookings (Red) & Manual Blocks (Gray).
- [ ] `POST /partner/block-date`
    - Logic: Ensure no existing WEB bookings for that unit/date before creating a block.
- [ ] `POST /partner/check-in/{booking_id}`
- [ ] `POST /partner/withdraw`

### **Webhooks**
- [ ] `POST /webhooks/midtrans`
    - Validate Signature.
    - If `settlement/capture`:
        1. Update Booking -> `PAID`.
        2. Create `wallet_transaction` (Credit Partner Balance - Commission).
        3. Send Notifications (Email/WA).
    - If `expire/cancel`: Update Booking -> `CANCELLED`.

## 3. Critical Business Logic Services

### **AvailabilityService.php**
- [ ] Method `isAvailable(unit_id, start_date, end_date, qty_requested)`
    - Must handle overlapping date ranges correctly.
    - Must account for "Manual Blocks".

### **PriceCalculatorService.php**
- [ ] Method `calculate(unit_id, nights)`
    - Base Price * Nights + Platform Fee (e.g., 5% or fixed).

## 4. Filament Admin Resources

- [ ] **PartnerResource**: Columns for KYC status, Actions to Approve/Reject.
- [ ] **BookingResource**: Read-only mostly, actions for Refund.
- [ ] **WithdrawalRequestResource**: List pending requests, Action to "Mark Transferred".

