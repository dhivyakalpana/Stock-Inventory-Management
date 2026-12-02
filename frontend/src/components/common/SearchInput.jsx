
import React from 'react';
import { Search, X } from 'lucide-react';
import './SkeletonLoader.css';

function SearchInput({
                         value,
                         onChange,
                         placeholder = 'Search...',
                         onClear
                     }) {
    return (
        <div className="search-input-wrapper">
            <Search size={18} className="search-input-icon" />

            <input
                type="text"
                className="search-input"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
            />

            {value && (
                <button
                    type="button"
                    className="search-clear-button"
                    onClick={onClear || (() => onChange(''))}
                    aria-label="Clear search"
                >
                    <X size={16} />
                </button>
            )}
        </div>
    );
}

export default SearchInput;
