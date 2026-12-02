
import { useState, useCallback } from 'react';

function useFormValidation(initialErrors = {}) {
    const [errors, setErrors] = useState(initialErrors);

    const validateField = useCallback((name, value, rules = {}) => {
        let error = '';

        if (rules.required && !String(value ?? '').trim()) {
            error = `${name} is required`;
        } else if (
            rules.minLength &&
            String(value).length < rules.minLength
        ) {
            error = `${name} must contain at least ${rules.minLength} characters`;
        } else if (
            rules.maxLength &&
            String(value).length > rules.maxLength
        ) {
            error = `${name} cannot exceed ${rules.maxLength} characters`;
        } else if (
            rules.email &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value))
        ) {
            error = 'Please enter a valid email address';
        } else if (
            rules.positive &&
            (!Number.isFinite(Number(value)) || Number(value) <= 0)
        ) {
            error = `${name} must be greater than zero`;
        }

        setErrors((previous) => ({
            ...previous,
            [name]: error
        }));

        return !error;
    }, []);

    const clearErrors = useCallback(() => {
        setErrors({});
    }, []);

    const clearFieldError = useCallback((name) => {
        setErrors((previous) => ({
            ...previous,
            [name]: ''
        }));
    }, []);

    return {
        errors,
        setErrors,
        validateField,
        clearErrors,
        clearFieldError,
        hasErrors: Object.values(errors).some(Boolean)
    };
}

export default useFormValidation;
