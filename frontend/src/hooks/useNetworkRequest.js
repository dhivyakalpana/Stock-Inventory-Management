
import { useState, useCallback } from 'react';
import { api } from '../api';

function useNetworkRequest() {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    const executeRequest = useCallback(async (requestConfig) => {
        setLoading(true);
        setError(null);

        try {
            const response = await api(requestConfig);
            setData(response.data);

            return response.data;
        } catch (requestError) {
            const message =
                requestError?.response?.data?.message ||
                requestError?.message ||
                'Unable to complete the request.';

            setError(message);
            throw requestError;
        } finally {
            setLoading(false);
        }
    }, []);

    const reset = () => {
        setLoading(false);
        setData(null);
        setError(null);
    };

    return {
        loading,
        data,
        error,
        executeRequest,
        reset
    };
}

export default useNetworkRequest;
