
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { fetchStockMovements } from '../redux/inventorySlice';

import PageHeader from '../components/common/PageHeader';
import DataTable from '../components/common/DataTable';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import SearchInput from '../components/common/SearchInput';
import Pagination from '../components/common/Pagination';
import ExportButton from '../components/common/ExportButton';
import StatusBadge from '../components/common/StatusBadge';

import { DEFAULT_PAGE_SIZE } from '../utils/constants';
import { formatDateTime } from '../utils/formatters';

function StockMovements() {
    const dispatch = useDispatch();

    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const {
        movements = [],
        loading,
        error
    } = useSelector((state) => state.inventory);

    useEffect(() => {
        dispatch(fetchStockMovements());
    }, [dispatch]);

    const filteredMovements = useMemo(() => {
        const search = searchTerm.trim().toLowerCase();

        if (!search) return movements;

        return movements.filter((movement) =>
            [
                movement.productName,
                movement.movementType,
                movement.reference,
                movement.quantity
            ].some((value) =>
                String(value ?? '').toLowerCase().includes(search)
            )
        );
    }, [movements, searchTerm]);

    const totalPages = Math.ceil(
        filteredMovements.length / DEFAULT_PAGE_SIZE
    );

    const paginatedMovements = useMemo(() => {
        const startIndex =
            (currentPage - 1) * DEFAULT_PAGE_SIZE;

        return filteredMovements.slice(
            startIndex,
            startIndex + DEFAULT_PAGE_SIZE
        );
    }, [filteredMovements, currentPage]);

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
            label: 'Product'
        },
        {
            key: 'movementType',
            label: 'Movement Type',
            render: (movement) => (
                <StatusBadge status={movement.movementType} />
            )
        },
        {
            key: 'quantity',
            label: 'Quantity'
        },
        {
            key: 'reference',
            label: 'Reference'
        },
        {
            key: 'createdAt',
            label: 'Movement Date',
            render: (movement) => formatDateTime(movement.createdAt)
        }
    ];

    const exportData = filteredMovements.map((movement) => ({
        productName: movement.productName ?? '',
        movementType: movement.movementType ?? '',
        quantity: movement.quantity ?? 0,
        reference: movement.reference ?? '',
        createdAt: movement.createdAt ?? ''
    }));

    return (
        <div className="stock-movements-page">
            <PageHeader
                title="Stock Movements"
                description="Track stock additions, deductions, adjustments, and transfers."
            />

            {error && (
                <ErrorMessage
                    message={error}
                    onRetry={() => dispatch(fetchStockMovements())}
                />
            )}

            {!loading && !error && movements.length === 0 ? (
                <EmptyState
                    title="No stock movements found"
                    message="Stock movement history will appear here when inventory changes occur."
                />
            ) : (
                <>
                    <div className="table-toolbar">
                        <SearchInput
                            value={searchTerm}
                            onChange={setSearchTerm}
                            placeholder="Search by product, movement type or reference..."
                            onClear={() => setSearchTerm('')}
                        />

                        <div className="d-flex align-items-center gap-3 flex-wrap">
              <span className="table-toolbar-count">
                Total movements: <strong>{filteredMovements.length}</strong>
              </span>

                            <ExportButton
                                data={exportData}
                                filename="stockflow-stock-movements.csv"
                            />
                        </div>
                    </div>

                    {!loading && !error && filteredMovements.length === 0 ? (
                        <EmptyState
                            title="No matching movements"
                            message="Try changing your search term."
                        />
                    ) : (
                        <>
                            <DataTable
                                columns={columns}
                                data={paginatedMovements}
                                loading={loading}
                                emptyMessage="No stock movements available."
                                rowKey="id"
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

export default StockMovements;
