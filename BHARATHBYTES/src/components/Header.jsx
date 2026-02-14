import React from 'react';
import { Bell, User } from 'lucide-react';
import styles from './Header.module.css';

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.title}>
                <h1>Workflow Assistant</h1>
            </div>
            <div className={styles.actions}>
                <button className={styles.iconButton}>
                    <Bell size={20} />
                </button>
                <div className={styles.userProfile}>
                    <div className={styles.avatar}>
                        <User size={20} />
                    </div>
                    <span className={styles.username}>User</span>
                </div>
            </div>
        </header>
    );
};

export default Header;
