
// Validate email address.
export const isValidEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
};

// Validate password.
export const isValidPassword = (password) => {
    return typeof password === 'string' && password.length >= 8;
};

// Validate required fields.
export const isRequired = (value) => {
    return (
        value !== null &&
        value !== undefined &&
        String(value).trim().length > 0
    );
};

// Validate positive number.
export const isPositiveNumber = (value) => {
    const number = Number(value);

    return Number.isFinite(number) && number > 0;
};

// Validate non-negative number.
export const isNonNegativeNumber = (value) => {
    const number = Number(value);

    return Number.isFinite(number) && number >= 0;
};

// Validate phone number.
export const isValidPhone = (phone) => {
    const phonePattern = /^\+?[0-9\s()-]{7,15}$/;

    return phonePattern.test(String(phone).trim());
};

// Check whether two passwords match.
export const passwordsMatch = (password, confirmPassword) => {
    return password === confirmPassword;
};

// Validate product SKU.
export const isValidSKU = (sku) => {
    const skuPattern = /^[A-Za-z0-9_-]{3,30}$/;

    return skuPattern.test(String(sku).trim());
};
