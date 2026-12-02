
import { useState, useMemo } from 'react';

function useFilter(data = []) {
    const [filters, setFilters] = useState({});

    const filteredData = useMemo(() => {
        return data.filter((item) => {
            return Object.entries(filters).every(([key, value]) => {
                if (
                    value === '' ||
                    value === null ||
                    value === undefined ||
                    value === 'ALL'
                ) {
                    return true;
                }

                const itemValue = item[key];

                if (itemValue === null || itemValue === undefined) {
                    return false;
                }

                return String(itemValue).toLowerCase() ===
                    String(value).toLowerCase();
            });
        });
    }, [data, filters]);

    const setFilter = (key, value) => {
        setFilters((previous) => ({
            ...previous,
            [key]: value
        }));
    };

    const clearFilters = () => {
        setFilters({});
    };

    return {
        filters,
        filteredData,
        setFilter,
        setFilters,
        clearFilters
    };
}

export default useFilter;
