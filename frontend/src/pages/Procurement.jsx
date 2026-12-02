import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Eye } from 'lucide-react';

import {
    fetchPurchaseOrders,
    updatePurchaseOrderStatus
} from '../redux/procurementSlice';

import PageHeader from '../components/common/PageHeader';
import DataTable from '../components/common/DataTable';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import SearchInput from '../components/common/SearchInput';
import Pagination from '../components/common/Pagination';
import ExportButton from '../components/common/ExportButton';
import StatusBadge from '../components/common/StatusBadge';

import PurchaseOrderDetails from '../components/procurement/PurchaseOrderDetails';

import {
    DEFAULT_PAGE_SIZE,
    PURCHASE_ORDER_STATUSES
} from '../utils/constants';

import {
    formatCurrency,
    formatDate
} from '../utils/formatters';

function Procurement() {
    const dispatch = useDispatch();

    const {
        purchaseOrders = [],
        loading,
        error
    } = useSelector((state) => state.procurement);

    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedPurchaseOrder, setSelectedPurchaseOrder] = useState(null);

    useEffect(() => {
        dispatch(fetchPurchaseOrders());
    }, [dispatch]);

    const filteredPurchaseOrders = useMemo(() => {
        const search = searchTerm.toLowerCase().trim();

        return purchaseOrders.filter((order) =>
            [
                order.id,
                order.orderNumber,
                order.supplierName,
                order.status
            ]
                .filter(Boolean)
                .some((value) =>
                    String(value).toLowerCase().includes(search)
                )
        );
    }, [purchaseOrders, searchTerm]);

    const totalPages = Math.ceil(
        filteredPurchaseOrders.length / DEFAULT_PAGE_SIZE
    );

    const paginatedPurchaseOrders = filteredPurchaseOrders.slice(
        (currentPage - 1) * DEFAULT_PAGE_SIZE,
        currentPage * DEFAULT_PAGE_SIZE
    );

    const handleStatusChange = async (orderId, status) => {
        try {
            await dispatch(
                updatePurchaseOrderStatus({ orderId, status })
            ).unwrap();

            dispatch(fetchPurchaseOrders());
        } catch (err) {
            console.error('Unable to update purchase order status:', err);
        }
    };

    const columns = [
        {
            key: 'orderNumber',
            label: 'Purchase Order',
            render: (order) => order.orderNumber || order.id || '-'
        },
        {
            key: 'supplierName',
            label: 'Supplier',
            render: (order) => order.supplierName || '-'
        },
        {
            key: 'orderDate',
            label: 'Order Date',
            render: (order) => formatDate(order.orderDate || order.createdAt)
        },
        {
            key: 'expectedDeliveryDate',
            label: 'Expected Delivery',
            render: (order) => formatDate(order.expectedDeliveryDate)
        },
        {
            key: 'totalAmount',
            label: 'Total Amount',
            render: (order) => formatCurrency(order.totalAmount)
        },
        {
            key: 'status',
            label: 'Status',
            render: (order) => <StatusBadge status={order.status} />
        },
        {
            key: 'updateStatus',
            label: 'Update Status',
            render: (order) => (
                <select
                    className="form-select form-select-sm"
                    value={order.status || 'DRAFT'}
                    onChange={(event) =>
                        handleStatusChange(order.id, event.target.value)
                    }
                    disabled={!order.id}
                    aria-label={`Update status for purchase order ${order.id}`}
                >
                    {PURCHASE_ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                            {status.replaceAll('_', ' ')}
                        </option>
                    ))}
                </select>
            )
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (order) => (
                <button
                    type="button"
                    className="btn btn-sm btn-outline-info"
                    title="View purchase order details"
                    onClick={() => setSelectedPurchaseOrder(order)}
                >
                    <Eye size={15} />
                </button>
            )
        }
    ];

    if (loading && purchaseOrders.length === 0) {
        return <LoadingSpinner message="Loading purchase orders..." />;
    }

    return (
        <div className="page-container">
            <PageHeader
                title="Procurement"
                description="Manage purchase orders and supplier deliveries."
            />

            {error && (
                <ErrorMessage
                    message={error}
                    onRetry={() => dispatch(fetchPurchaseOrders())}
                />
            )}

            <div className="card border-0 shadow-sm p-3 mb-3">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <div style={{ minWidth: '250px', flex: 1 }}>
                        <SearchInput
                            value={searchTerm}
                            onChange={(value) => {
                                setSearchTerm(value);
                                setCurrentPage(1);
                            }}
                            placeholder="Search purchase orders..."
                        />
                    </div>

                    <ExportButton
                        data={filteredPurchaseOrders}
                        filename="purchase-orders.csv"
                    />
                </div>
            </div>

            <div className="card border-0 shadow-sm p-3">
                {filteredPurchaseOrders.length === 0 && !loading ? (
                    <EmptyState
                        title="No purchase orders found"
                        message={
                            searchTerm
                                ? 'Try changing your search term.'
                                : 'Purchase orders will appear here when available.'
                        }
                    />
                ) : (
                    <>
                        <DataTable
                            columns={columns}
                            data={paginatedPurchaseOrders}
                            loading={loading}
                            rowKey="id"
                            emptyMessage="No purchase orders found."
                        />

                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                        />
                    </>
                )}
            </div>

            <PurchaseOrderDetails
                purchaseOrder={selectedPurchaseOrder}
                isOpen={Boolean(selectedPurchaseOrder)}
                onClose={() => setSelectedPurchaseOrder(null)}
            />
        </div>
    );
}

export default Procurement;
