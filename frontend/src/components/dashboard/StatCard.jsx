
import React from 'react';

function StatCard({
                      title,
                      value,
                      description,
                      icon: Icon,
                      color = 'blue'
                  }) {
    return (
        <div className={`stat-card stat-card-${color}`}>
            <div className="stat-card-content">
                <div>
                    <p className="stat-card-title">{title}</p>

                    <h3 className="stat-card-value">
                        {value ?? 0}
                    </h3>

                    {description && (
                        <span className="stat-card-description">
              {description}
            </span>
                    )}
                </div>

                <div className="stat-card-icon">
                    {Icon && <Icon size={25} />}
                </div>
            </div>
        </div>
    );
}

export default StatCard;
