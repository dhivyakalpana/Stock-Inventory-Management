
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Eye } from 'lucide-react';

import {
    fetchOrders,
    updateOrderStatus
} from '../redux/orderSlice';

import PageHeader from '../components/common/PageHeader';
import DataTable from '../components/common/DataTable';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import SearchInput from '../components/common/SearchInput';
import Pagination from '../components/common/Pagination';
import ExportButton from '../components/common/ExportButton';
import StatusBadge from '../components/common/StatusBadge';

import OrderDetails from '../components/orders/OrderDetails';

import {
    DEFAULT_PAGE_SIZE,
    ORDER_STATUSES
} from '../utils/constants';

import {
    formatCurrency,
    formatDate
} from '../utils/formatters';

function Orders() {
    const dispatch = useDispatch();

    const {
        orders = [],
        loading,
        error
    } = useSelector((state) => state.orders);

    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        dispatch(fetchOrders());
    }, [dispatch]);

    const filteredOrders = useMemo(() => {
        const search = searchTerm.toLowerCase().trim();

        return orders.filter((order) =>
            [
                order.id,
                order.orderNumber,
                order.customerName,
                order.status
            ]
                .filter(Boolean)
                .some((value) =>
                    String(value).toLowerCase().includes(search)
                )
        );
    }, [orders, searchTerm]);

    const totalPages = Math.ceil(
        filteredOrders.length / DEFAULT_PAGE_SIZE
    );

    const paginatedOrders = filteredOrders.slice(
        (currentPage - 1) * DEFAULT_PAGE_SIZE,
        currentPage * DEFAULT_PAGE_SIZE
    );

    const handleStatusChange = async (orderId, status) => {
        try {
            await dispatch(
                updateOrderStatus({ orderId, status })
            ).unwrap();

            dispatch(fetchOrders());
        } catch (err) {
            console.error('Unable to update order status:', err);
        }
    };

    const columns = [
        {
            key: 'orderNumber',
            label: 'Order Number',
            render: (order) => order.orderNumber || order.id || '-'
        },
        {
            key: 'customerName',
            label: 'Customer',
            render: (order) => order.customerName || '-'
        },
        {
            key: 'orderDate',
            label: 'Order Date',
            render: (order) => formatDate(order.orderDate || order.createdAt)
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
                    value={order.status || 'PENDING'}
                    onChange={(event) =>
                        handleStatusChange(order.id, event.target.value)
                    }
                    disabled={!order.id}
                    aria-label={`Update status for order ${order.id}`}
                >
                    {ORDER_STATUSES.map((status) => (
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
                    title="View order details"
                    onClick={() => setSelectedOrder(order)}
                >
                    <Eye size={15} />
                </button>
            )
        }
    ];

    if (loading && orders.length === 0) {
        return <LoadingSpinner message="Loading orders..." />;
    }

    return (
        <div className="page-container">
            <PageHeader
                title="Orders"
                description="View customer orders and manage their statuses."
            />

            {error && (
                <ErrorMessage
                    message={error}
                    onRetry={() => dispatch(fetchOrders())}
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
                            placeholder="Search orders..."
                        />
                    </div>

                    <ExportButton
                        data={filteredOrders}
                        filename="orders.csv"
                    />
                </div>
            </div>

            <div className="card border-0 shadow-sm p-3">
                {filteredOrders.length === 0 && !loading ? (
                    <EmptyState
                        title="No orders found"
                        message={
                            searchTerm
                                ? 'Try changing your search term.'
                                : 'Orders will appear here when available.'
                        }
                    />
                ) : (
                    <>
                        <DataTable
                            columns={columns}
                            data={paginatedOrders}
                            loading={loading}
                            rowKey="id"
                            emptyMessage="No orders found."
                        />

                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                        />
                    </>
                )}
            </div>

            <OrderDetails
                order={selectedOrder}
                isOpen={Boolean(selectedOrder)}
                onClose={() => setSelectedOrder(null)}
            />
        </div>
    );
}

export default Orders;
