
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function Pagination({
                        currentPage,
                        totalPages,
                        onPageChange
                    }) {
    if (totalPages <= 1) {
        return null;
    }

    const getPageNumbers = () => {
        const pages = [];

        for (let page = 1; page <= totalPages; page++) {
            pages.push(page);
        }

        return pages;
    };

    return (
        <div className="pagination-container">
            <button
                type="button"
                className="pagination-button"
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
            >
                <ChevronLeft size={17} />
                Previous
            </button>

            <div className="pagination-pages">
                {getPageNumbers().map((page) => (
                    <button
                        type="button"
                        key={page}
                        className={`pagination-page ${
                            currentPage === page ? 'active' : ''
                        }`}
                        onClick={() => onPageChange(page)}
                    >
                        {page}
                    </button>
                ))}
            </div>

            <button
                type="button"
                className="pagination-button"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
            >
                Next
                <ChevronRight size={17} />
            </button>
        </div>
    );
}

export default Pagination;
