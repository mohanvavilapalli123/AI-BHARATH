import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    PenTool,
    FileText,
    Tags,
    Users,
    Calendar,
    BarChart2
} from 'lucide-react';
import styles from './Sidebar.module.css';

const Sidebar = () => {
    const navItems = [
        { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { path: '/create', label: 'AI Helper', icon: <PenTool size={20} /> },
        { path: '/transform', label: 'Transformer', icon: <FileText size={20} /> },
        { path: '/discovery', label: 'Discovery', icon: <Tags size={20} /> },
        { path: '/personalization', label: 'Personalization', icon: <Users size={20} /> },
        { path: '/schedule', label: 'Planning', icon: <Calendar size={20} /> },
        { path: '/analytics', label: 'Analytics', icon: <BarChart2 size={20} /> },
    ];

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                Antigravity Content
            </div>
            <nav className={styles.nav}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                        }
                    >
                        {item.icon}
                        <span className={styles.label}>{item.label}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
