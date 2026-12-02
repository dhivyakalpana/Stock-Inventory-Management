
import React from 'react';
import { Plus } from 'lucide-react';

function PageHeader({
                        title,
                        description,
                        actionLabel,
                        onAction,
                        actionIcon: ActionIcon
                    }) {
    return (
        <div className="page-header">
            <div className="page-header-info">
                <h2>{title}</h2>

                {description && (
                    <p>{description}</p>
                )}
            </div>

            {actionLabel && (
                <button
                    type="button"
                    className="btn btn-primary page-header-action"
                    onClick={onAction}
                >
                    {ActionIcon ? (
                        <ActionIcon size={18} />
                    ) : (
                        <Plus size={18} />
                    )}

                    <span>{actionLabel}</span>
                </button>
            )}
        </div>
    );
}

export default PageHeader;
