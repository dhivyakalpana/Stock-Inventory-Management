
import { useState, useCallback } from 'react';

function useAsync(asyncFunction) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const execute = useCallback(async (...args) => {
        setLoading(true);
        setError(null);

        try {
            const result = await asyncFunction(...args);
            setData(result);
            return result;
        } catch (err) {
            const errorMessage =
                err?.response?.data?.message ||
                err?.message ||
                'Something went wrong.';

            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    }, [asyncFunction]);

    const reset = () => {
        setData(null);
        setError(null);
        setLoading(false);
    };

    return {
        data,
        loading,
        error,
        execute,
        reset
    };
}

export default useAsync;
