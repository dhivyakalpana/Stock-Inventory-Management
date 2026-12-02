
import React from 'react';
import './WarehouseDetails.css';
import Modal from '../common/Modal';
import StatusBadge from '../common/StatusBadge';
import { formatDate } from '../../utils/formatters';

function WarehouseDetails({ warehouse, isOpen, onClose }) {
    if (!warehouse) {
        return null;
    }

    const details = [
        { label: 'Warehouse ID', value: warehouse.id },
        { label: 'Warehouse Name', value: warehouse.name },
        { label: 'Location', value: warehouse.location },
        { label: 'Address', value: warehouse.address },
        { label: 'Contact Person', value: warehouse.contactPerson },
        { label: 'Phone Number', value: warehouse.phone }
    ];

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Warehouse Details"
            size="medium"
        >
            <div className="warehouse-details">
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

                {warehouse.status && (
                    <div className="row mb-3">
                        <div className="col-5">
                            <strong>Status</strong>
                        </div>

                        <div className="col-7">
                            <StatusBadge status={warehouse.status} />
                        </div>
                    </div>
                )}

                {warehouse.createdAt && (
                    <div className="row mb-3">
                        <div className="col-5">
                            <strong>Created Date</strong>
                        </div>

                        <div className="col-7">
                            <span>{formatDate(warehouse.createdAt)}</span>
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

export default WarehouseDetails;
