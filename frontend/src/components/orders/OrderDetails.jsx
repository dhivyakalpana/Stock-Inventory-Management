
import React from 'react';
import './OrderDetails.css';
import Modal from '../common/Modal';
import StatusBadge from '../common/StatusBadge';
import { formatCurrency, formatDateTime } from '../../utils/formatters';

function OrderDetails({ order, isOpen, onClose }) {
    if (!order) {
        return null;
    }

    const details = [
        { label: 'Order ID', value: order.id },
        { label: 'Customer Name', value: order.customerName },
        { label: 'Customer Email', value: order.customerEmail },
        { label: 'Order Date', value: formatDateTime(order.createdAt) },
        { label: 'Payment Method', value: order.paymentMethod },
        { label: 'Total Amount', value: formatCurrency(order.totalAmount) }
    ];

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Order Details"
            size="medium"
        >
            <div className="order-details">
                {details.map((detail) => (
                    <div className="row mb-3" key={detail.label}>
                        <div className="col-5">
                            <strong>{detail.label}</strong>
                        </div>

                        <div className="col-7">
                            <span>{detail.value || '-'}</span>
                        </div>
                    </div>
                ))}

                <div className="row mb-3">
                    <div className="col-5">
                        <strong>Order Status</strong>
                    </div>

                    <div className="col-7">
                        <StatusBadge status={order.status} />
                    </div>
                </div>

                {Array.isArray(order.items) && order.items.length > 0 && (
                    <div className="mt-4">
                        <h6 className="fw-bold mb-3">Order Items</h6>

                        <div className="table-responsive">
                            <table className="table table-sm">
                                <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Quantity</th>
                                    <th>Price</th>
                                </tr>
                                </thead>

                                <tbody>
                                {order.items.map((item, index) => (
                                    <tr key={item.id || index}>
                                        <td>{item.productName || item.name || '-'}</td>
                                        <td>{item.quantity ?? 0}</td>
                                        <td>{formatCurrency(item.price)}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                <div className="d-flex justify-content-end mt-4">
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onClose}
                    >
                        Close
                    </button>
                </div>
            </div>
        </Modal>
    );
}

export default OrderDetails;
