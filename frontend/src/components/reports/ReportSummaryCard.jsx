
import React from 'react';
import './ReportSummaryCard.css';

function ReportSummaryCard({
                               title,
                               value,
                               description,
                               icon: Icon,
                               color = 'primary'
                           }) {
    return (
        <div className={`report-summary-card report-summary-${color}`}>
            <div className="report-summary-content">
        <span className="report-summary-title">
          {title}
        </span>

                <h3 className="report-summary-value">
                    {value ?? 0}
                </h3>

                {description && (
                    <p className="report-summary-description">
                        {description}
                    </p>
                )}
            </div>

            {Icon && (
                <div className="report-summary-icon">
                    <Icon size={24} />
                </div>
            )}
        </div>
    );
}

export default ReportSummaryCard;
