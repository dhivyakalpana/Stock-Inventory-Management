
import React from 'react';
import './PurchaseOrderDetails.css';
import Modal from '../common/Modal';
import StatusBadge from '../common/StatusBadge';
import { formatCurrency, formatDateTime } from '../../utils/formatters';

function PurchaseOrderDetails({
                                  purchaseOrder,
                                  isOpen,
                                  onClose
                              }) {
    if (!purchaseOrder) {
        return null;
    }

    const details = [
        { label: 'Purchase Order ID', value: purchaseOrder.id },
        { label: 'Supplier Name', value: purchaseOrder.supplierName },
        { label: 'Supplier Email', value: purchaseOrder.supplierEmail },
        {
            label: 'Order Date',
            value: formatDateTime(purchaseOrder.createdAt)
        },
        {
            label: 'Expected Delivery',
            value: formatDateTime(purchaseOrder.expectedDeliveryDate)
        },
        {
            label: 'Total Amount',
            value: formatCurrency(purchaseOrder.totalAmount)
        }
    ];

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Purchase Order Details"
            size="large"
        >
            <div className="purchase-order-details">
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
                        <strong>Purchase Order Status</strong>
                    </div>

                    <div className="col-7">
                        <StatusBadge status={purchaseOrder.status} />
                    </div>
                </div>

                {Array.isArray(purchaseOrder.items) &&
                    purchaseOrder.items.length > 0 && (
                        <div className="mt-4">
                            <h6 className="fw-bold mb-3">Purchase Order Items</h6>

                            <div className="table-responsive">
                                <table className="table table-sm">
                                    <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>Quantity</th>
                                        <th>Unit Price</th>
                                        <th>Subtotal</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {purchaseOrder.items.map((item, index) => (
                                        <tr key={item.id || index}>
                                            <td>
                                                {item.productName || item.name || '-'}
                                            </td>
                                            <td>{item.quantity ?? 0}</td>
                                            <td>{formatCurrency(item.unitPrice ?? item.price)}</td>
                                            <td>
                                                {formatCurrency(
                                                    item.subtotal ??
                                                    Number(item.quantity || 0) *
                                                    Number(item.unitPrice ?? item.price ?? 0)
                                                )}
                                            </td>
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

export default PurchaseOrderDetails;
