
import { CURRENCY, CURRENCY_SYMBOL } from './constants';

// Format currency in Indian Rupees.
export const formatCurrency = (amount) => {
    const value = Number(amount);

    if (!Number.isFinite(value)) {
        return `${CURRENCY_SYMBOL}0.00`;
    }

    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: CURRENCY,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
};

// Format date.
export const formatDate = (date) => {
    if (!date) {
        return '-';
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return '-';
    }

    return parsedDate.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
};

// Format date and time.
export const formatDateTime = (date) => {
    if (!date) {
        return '-';
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return '-';
    }

    return parsedDate.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

// Format numbers.
export const formatNumber = (value) => {
    const number = Number(value);

    if (!Number.isFinite(number)) {
        return '0';
    }

    return new Intl.NumberFormat('en-IN').format(number);
};

// Convert status into readable text.
export const formatStatus = (status) => {
    if (!status) {
        return '-';
    }

    return String(status)
        .toLowerCase()
        .replaceAll('_', ' ')
        .replace(/\b\w/g, (character) => character.toUpperCase());
};
