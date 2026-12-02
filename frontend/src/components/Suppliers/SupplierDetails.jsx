
import React from 'react';
import './SupplierDetails.css';
import Modal from '../common/Modal';
import { formatDate } from '../../utils/formatters';

function SupplierDetails({ supplier, isOpen, onClose }) {
    if (!supplier) {
        return null;
    }

    const details = [
        { label: 'Supplier ID', value: supplier.id },
        { label: 'Supplier Name', value: supplier.name },
        { label: 'Contact Person', value: supplier.contactPerson },
        { label: 'Email Address', value: supplier.email },
        { label: 'Phone Number', value: supplier.phone },
        { label: 'Address', value: supplier.address },
        { label: 'Status', value: supplier.status },
        {
            label: 'Created Date',
            value: formatDate(supplier.createdAt)
        }
    ];

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Supplier Details"
            size="medium"
        >
            <div className="supplier-details">
                {details.map((detail) => (
                    <div className="row mb-3" key={detail.label}>
                        <div className="col-5">
                            <strong className="text-secondary">
                                {detail.label}
                            </strong>
                        </div>

                        <div className="col-7">
              <span>
                {detail.value || '-'}
              </span>
                        </div>
                    </div>
                ))}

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

export default SupplierDetails;
