
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';

import Sidebar from './Sidebar';
import Header from './Header';
import Breadcrumb from './Breadcrumb';
import AppFooter from './AppFooter';

function MainLayout() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="app-layout">
            <Sidebar
                isOpen={isOpen}
                setIsOpen={setIsOpen}
            />

            <div className="main-content">
                <Header setIsOpen={setIsOpen} />

                <main className="page-content">
                    <Breadcrumb />
                    <Outlet />
                </main>

                <AppFooter />
            </div>
        </div>
    );
}

export default MainLayout;
