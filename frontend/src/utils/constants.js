
export const APP_NAME = 'StockFlow';

export const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export const ORDER_STATUSES = [
    'PENDING',
    'PROCESSING',
    'COMPLETED',
    'CANCELLED'
];

export const PURCHASE_ORDER_STATUSES = [
    'DRAFT',
    'SUBMITTED',
    'APPROVED',
    'RECEIVED',
    'CANCELLED'
];

export const STOCK_MOVEMENT_TYPES = [
    'IN',
    'OUT',
    'ADJUSTMENT',
    'TRANSFER'
];

export const USER_ROLES = [
    'ADMIN',
    'MANAGER',
    'STAFF'
];

export const DEFAULT_PAGE_SIZE = 10;

export const CURRENCY = 'INR';

export const CURRENCY_SYMBOL = '₹';

export const LOW_STOCK_THRESHOLD = 10;
