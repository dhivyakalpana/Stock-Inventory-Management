
import React from 'react';

function SkeletonLoader({
                            count = 3,
                            height = 20,
                            width = '100%',
                            className = ''
                        }) {
    return (
        <div className={`skeleton-loader-container ${className}`}>
            {Array.from({ length: count }).map((_, index) => (
                <div
                    key={index}
                    className="skeleton-loader-item"
                    style={{
                        height: `${height}px`,
                        width
                    }}
                />
            ))}
        </div>
    );
}

export default SkeletonLoader;
