
import { useState, useCallback } from 'react';

function useApiError() {
    const [error, setError] = useState(null);

    const handleApiError = useCallback((apiError) => {
        const message =
            apiError?.response?.data?.message ||
            apiError?.response?.data?.error ||
            apiError?.message ||
            'Something went wrong. Please try again.';

        setError(message);

        return message;
    }, []);

    const clearError = useCallback(() => {
        setError(null);
    }, []);

    return {
        error,
        setError,
        handleApiError,
        clearError
    };
}

export default useApiError;
