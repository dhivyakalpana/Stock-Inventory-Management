
import { useState, useMemo } from 'react';

function usePagination(data = [], itemsPerPage = 10) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.max(
        1,
        Math.ceil(data.length / itemsPerPage)
    );

    const currentData = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;

        return data.slice(startIndex, endIndex);
    }, [data, currentPage, itemsPerPage]);

    const goToPage = (page) => {
        const validPage = Math.min(
            Math.max(1, page),
            totalPages
        );

        setCurrentPage(validPage);
    };

    const nextPage = () => {
        goToPage(currentPage + 1);
    };

    const previousPage = () => {
        goToPage(currentPage - 1);
    };

    return {
        currentPage,
        totalPages,
        currentData,
        goToPage,
        nextPage,
        previousPage,
        setCurrentPage
    };
}

export default usePagination;
