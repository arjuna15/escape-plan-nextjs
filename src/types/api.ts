export interface User {
    id: number;
    name: string;
    email: string;
    role: 'customer' | 'partner' | 'admin';
}

export interface Unit {
    id: number;
    glamping_id: number;
    name: string;
    description: string;
    price_per_night: number;
    stock_quantity: number;
}

export interface Glamping {
    id: number;
    slug: string;
    name: string;
    description: string;
    location: string;
    price: number;
    rating: number;
    thumbnail: string;
    images: string[];
    amenities: string[];
    vibe: string; // e.g., "Riverside", "Mountain", "Forest"
    access_type?: "city_car" | "suv_only" | "motor_only";
    partner_id: number;
    units?: Unit[];
}

export interface Booking {
    id: number;
    user_id: number;
    glamping_id: number;
    check_in: string; // YYYY-MM-DD
    check_out: string; // YYYY-MM-DD
    total_price: number;
    status: 'pending' | 'confirmed' | 'cancelled';
    snap_token?: string;
}

export interface BlockedDate {
    date: string; // YYYY-MM-DD
    reason?: string;
}

// Admin & Payout Types

export interface DashboardStats {
    total_revenue: number;
    active_users: number;
    pending_approvals: number;
    recent_bookings: Booking[];
}

export interface AdminGlamping extends Glamping {
    status: 'active' | 'pending' | 'rejected';
    rejection_reason?: string;
    submitted_at: string;
    partner_name: string;
}

export interface PayoutRequest {
    id: number;
    partner_id: number;
    partner_name: string;
    bank_name: string;
    account_number: string;
    amount: number;
    requested_at: string;
    status: 'pending' | 'processed';
}
