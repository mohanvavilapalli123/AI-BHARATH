import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import styles from './Layout.module.css';

const Layout = () => {
    return (
        <div className={styles.container}>
            <Sidebar />
            <main className={styles.mainContent}>
                <Header />
                <div className={styles.contentArea}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
