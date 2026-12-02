
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { fetchInventory } from '../redux/inventorySlice';

import PageHeader from '../components/common/PageHeader';
import DataTable from '../components/common/DataTable';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import SearchInput from '../components/common/SearchInput';
import Pagination from '../components/common/Pagination';
import ExportButton from '../components/common/ExportButton';
import StatusBadge from '../components/common/StatusBadge';

import { DEFAULT_PAGE_SIZE } from '../utils/constants';

function Inventory() {
    const dispatch = useDispatch();

    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const {
        items = [],
        loading,
        error
    } = useSelector((state) => state.inventory);

    useEffect(() => {
        dispatch(fetchInventory());
    }, [dispatch]);

    const filteredInventory = useMemo(() => {
        const search = searchTerm.trim().toLowerCase();

        if (!search) {
            return items;
        }

        return items.filter((item) =>
            [
                item.productName,
                item.productId,
                item.sku,
                item.status
            ].some((value) =>
                String(value ?? '').toLowerCase().includes(search)
            )
        );
    }, [items, searchTerm]);

    const totalPages = Math.ceil(
        filteredInventory.length / DEFAULT_PAGE_SIZE
    );

    const paginatedInventory = useMemo(() => {
        const startIndex =
            (currentPage - 1) * DEFAULT_PAGE_SIZE;

        return filteredInventory.slice(
            startIndex,
            startIndex + DEFAULT_PAGE_SIZE
        );
    }, [filteredInventory, currentPage]);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);

    useEffect(() => {
        if (totalPages > 0 && currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const columns = [
        {
            key: 'productName',
            label: 'Product Name'
        },
        {
            key: 'sku',
            label: 'SKU'
        },
        {
            key: 'quantity',
            label: 'Available Quantity'
        },
        {
            key: 'reorderLevel',
            label: 'Reorder Level'
        },
        {
            key: 'status',
            label: 'Stock Status',
            render: (item) => (
                <StatusBadge status={item.status || 'UNKNOWN'} />
            )
        }
    ];

    const exportData = filteredInventory.map((item) => ({
        productName: item.productName ?? '',
        productId: item.productId ?? '',
        sku: item.sku ?? '',
        quantity: item.quantity ?? 0,
        reorderLevel: item.reorderLevel ?? 0,
        status: item.status ?? ''
    }));

    return (
        <div className="inventory-page">
            <PageHeader
                title="Inventory"
                description="Monitor available stock levels and identify products that need replenishment."
            />

            {error && (
                <ErrorMessage
                    message={error}
                    onRetry={() => dispatch(fetchInventory())}
                />
            )}

            {!loading && !error && items.length === 0 ? (
                <EmptyState
                    title="No inventory records found"
                    message="Inventory records will appear here when products are available."
                />
            ) : (
                <>
                    <div className="table-toolbar">
                        <SearchInput
                            value={searchTerm}
                            onChange={setSearchTerm}
                            placeholder="Search by product name, SKU or status..."
                            onClear={() => setSearchTerm('')}
                        />

                        <div className="d-flex align-items-center gap-3 flex-wrap">
              <span className="table-toolbar-count">
                Total records: <strong>{filteredInventory.length}</strong>
              </span>

                            <ExportButton
                                data={exportData}
                                filename="stockflow-inventory.csv"
                            />
                        </div>
                    </div>

                    {!loading && !error && filteredInventory.length === 0 ? (
                        <EmptyState
                            title="No matching inventory records"
                            message="Try another search term."
                        />
                    ) : (
                        <>
                            <DataTable
                                columns={columns}
                                data={paginatedInventory}
                                loading={loading}
                                emptyMessage="No inventory records available."
                                rowKey="productId"
                            />

                            {!loading && (
                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    onPageChange={setCurrentPage}
                                />
                            )}
                        </>
                    )}
                </>
            )}
        </div>
    );
}

export default Inventory;
