
import React from 'react';
import { Filter, X } from 'lucide-react';
import './ProductFilters.css';

function ProductFilters({
                            statusFilter,
                            onStatusChange,
                            onClear
                        }) {
    return (
        <div className="product-filters">

            <div className="product-filter-label">
                <Filter size={17} />
                <span>Filter by Stock Status</span>
            </div>

            <select
                className="form-select product-filter-select"
                value={statusFilter}
                onChange={(event) => onStatusChange(event.target.value)}
            >
                <option value="ALL">All Products</option>
                <option value="IN_STOCK">In Stock</option>
                <option value="LOW_STOCK">Low Stock</option>
                <option value="OUT_OF_STOCK">Out of Stock</option>
            </select>

            {statusFilter !== 'ALL' && (
                <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm product-filter-clear"
                    onClick={onClear}
                >
                    <X size={15} />
                    Clear Filter
                </button>
            )}

        </div>
    );
}

export default ProductFilters;
