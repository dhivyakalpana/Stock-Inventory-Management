
import React from 'react';
import { Package, Tag, IndianRupee, Boxes, AlertTriangle } from 'lucide-react';

import Modal from '../common/Modal';
import StatusBadge from '../common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/formatters';
import './ProductDetails.css';

function ProductDetails({ product, isOpen, onClose }) {
    if (!product) {
        return null;
    }

    const quantity = Number(product.quantity ?? 0);
    const reorderLevel = Number(product.reorderLevel ?? 0);

    const stockStatus =
        quantity === 0
            ? 'OUT_OF_STOCK'
            : quantity <= reorderLevel
                ? 'LOW_STOCK'
                : 'IN_STOCK';

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Product Details"
            size="medium"
        >
            <div className="product-details">

                <div className="product-details-header">
                    <div className="product-details-icon">
                        <Package size={32} />
                    </div>

                    <div>
                        <h4>{product.name || 'Unnamed Product'}</h4>
                        <p className="text-muted mb-0">
                            SKU: {product.sku || '-'}
                        </p>
                    </div>
                </div>

                <hr />

                <div className="row g-3">

                    <div className="col-md-6">
                        <div className="product-detail-item">
                            <Tag size={18} />
                            <div>
                                <span>Product ID</span>
                                <strong>{product.id || '-'}</strong>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="product-detail-item">
                            <IndianRupee size={18} />
                            <div>
                                <span>Unit Price</span>
                                <strong>{formatCurrency(product.price)}</strong>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="product-detail-item">
                            <Boxes size={18} />
                            <div>
                                <span>Available Quantity</span>
                                <strong>{quantity}</strong>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="product-detail-item">
                            <AlertTriangle size={18} />
                            <div>
                                <span>Reorder Level</span>
                                <strong>{reorderLevel}</strong>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="mt-3">
                    <label className="form-label fw-semibold">
                        Stock Status
                    </label>

                    <div>
                        <StatusBadge status={stockStatus} />
                    </div>
                </div>

                <div className="mt-3">
                    <label className="form-label fw-semibold">
                        Description
                    </label>

                    <p className="text-muted">
                        {product.description || 'No description available.'}
                    </p>
                </div>

                <div className="mt-3">
                    <label className="form-label fw-semibold">
                        Created Date
                    </label>

                    <p className="text-muted">
                        {formatDate(product.createdAt)}
                    </p>
                </div>

                <div className="text-end mt-4">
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

export default ProductDetails;
