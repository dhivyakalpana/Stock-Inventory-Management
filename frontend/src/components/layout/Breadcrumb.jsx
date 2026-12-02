import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import './Breadcrumb.css';

function Breadcrumb() {
    const location = useLocation();

    const pathnames = location.pathname
        .split('/')
        .filter((pathname) => pathname);

    const formatLabel = (value) => {
        return value
            .replace(/-/g, ' ')
            .replace(/\b\w/g, (character) => character.toUpperCase());
    };

    return (
        <nav className="breadcrumb-container" aria-label="Breadcrumb">
            <Link to="/" className="breadcrumb-home">
                <Home size={16} />
                <span>Home</span>
            </Link>

            {pathnames.map((pathname, index) => {
                const route = `/${pathnames.slice(0, index + 1).join('/')}`;
                const isLast = index === pathnames.length - 1;

                return (
                    <React.Fragment key={route}>
                        <ChevronRight size={15} className="breadcrumb-separator" />

                        {isLast ? (
                            <span className="breadcrumb-current">
                {formatLabel(pathname)}
              </span>
                        ) : (
                            <Link to={route} className="breadcrumb-link">
                                {formatLabel(pathname)}
                            </Link>
                        )}
                    </React.Fragment>
                );
            })}
        </nav>
    );
}

export default Breadcrumb;
