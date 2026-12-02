
import { useState, useMemo } from 'react';

function useSearch(data = [], searchFields = []) {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredData = useMemo(() => {
        if (!searchTerm.trim()) {
            return data;
        }

        const normalizedSearch = searchTerm.toLowerCase().trim();

        return data.filter((item) =>
            searchFields.some((field) => {
                const value = item[field];

                if (value === null || value === undefined) {
                    return false;
                }

                return String(value)
                    .toLowerCase()
                    .includes(normalizedSearch);
            })
        );
    }, [data, searchFields, searchTerm]);

    const clearSearch = () => {
        setSearchTerm('');
    };

    return {
        searchTerm,
        setSearchTerm,
        filteredData,
        clearSearch
    };
}

export default useSearch;
