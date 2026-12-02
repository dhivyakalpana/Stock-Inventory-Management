
import React from 'react';
import { Search, X } from 'lucide-react';

function TableToolbar({
                          searchTerm,
                          onSearchChange,
                          totalItems = 0,
                          placeholder = 'Search records...'
                      }) {
    return (
        <div className="table-toolbar">
            <div className="table-toolbar-search">
                <Search size={18} />

                <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder={placeholder}
                />

                {searchTerm && (
                    <button
                        type="button"
                        onClick={() => onSearchChange('')}
                        aria-label="Clear search"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            <div className="table-toolbar-count">
                Total records: <strong>{totalItems}</strong>
            </div>
        </div>
    );
}

export default TableToolbar;
