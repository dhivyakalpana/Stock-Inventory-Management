
import React from 'react';
import { Inbox, Plus } from 'lucide-react';

function EmptyState({
                        title = 'No data available',
                        message = 'There are no records to display yet.',
                        actionLabel,
                        onAction
                    }) {
    return (
        <div className="empty-state">
            <div className="empty-state-icon">
                <Inbox size={36} />
            </div>

            <h3>{title}</h3>

            <p>{message}</p>

            {actionLabel && onAction && (
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onAction}
                >
                    <Plus size={16} />
                    {actionLabel}
                </button>
            )}
        </div>
    );
}

export default EmptyState;
