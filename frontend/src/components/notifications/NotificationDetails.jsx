
import React from 'react';
import './NotificationDetails.css';
import Modal from '../common/Modal';
import StatusBadge from '../common/StatusBadge';
import { formatDateTime } from '../../utils/formatters';

function NotificationDetails({ notification, isOpen, onClose }) {
    if (!notification) {
        return null;
    }

    const details = [
        { label: 'Notification ID', value: notification.id },
        { label: 'Title', value: notification.title },
        {
            label: 'Message',
            value: notification.message || notification.description
        },
        { label: 'Type', value: notification.type },
        {
            label: 'Created Date',
            value: formatDateTime(notification.createdAt)
        }
    ];

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Notification Details"
            size="medium"
        >
            <div className="notification-details">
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
                        <strong>Read Status</strong>
                    </div>

                    <div className="col-7">
                        <StatusBadge
                            status={notification.read ? 'READ' : 'UNREAD'}
                        />
                    </div>
                </div>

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

export default NotificationDetails;
