
import React from 'react';

function StatusBadge({ status }) {
    const normalizedStatus = String(status || 'UNKNOWN')
        .toLowerCase()
        .replaceAll('_', '-');

    const getStatusClass = () => {
        switch (normalizedStatus) {
            case 'active':
            case 'completed':
            case 'received':
            case 'approved':
            case 'in-stock':
                return 'status-active';

            case 'pending':
            case 'processing':
            case 'draft':
            case 'submitted':
            case 'low-stock':
                return 'status-pending';

            case 'cancelled':
            case 'inactive':
            case 'rejected':
            case 'out-of-stock':
                return 'status-cancelled';

            default:
                return 'status-default';
        }
    };

    const displayStatus = String(status || 'UNKNOWN')
        .toLowerCase()
        .replaceAll('_', ' ')
        .replace(/\b\w/g, (character) => character.toUpperCase());

    return (
        <span className={`status-badge ${getStatusClass()}`}>
      {displayStatus}
    </span>
    );
}

export default StatusBadge;
