import React from 'react';
import Card from '../components/Card';
import { PenTool, Activity, Calendar } from 'lucide-react';
import styles from './Dashboard.module.css';

const Dashboard = () => {
    return (
        <div className={styles.dashboard}>
            <div className={styles.welcome}>
                <h2>Good evening, User</h2>
                <p>Ready to create some amazing content today?</p>
            </div>

            <div className={styles.statsGrid}>
                <Card title="Content Created">
                    <div className={styles.statValue}>24</div>
                    <div className={styles.statLabel}>Posts this month</div>
                </Card>
                <Card title="Engagement">
                    <div className={styles.statValue}>+12%</div>
                    <div className={styles.statLabel}>vs last week</div>
                </Card>
                <Card title="Scheduled">
                    <div className={styles.statValue}>8</div>
                    <div className={styles.statLabel}>Upcoming posts</div>
                </Card>
            </div>

            <div className={styles.recentActivity}>
                <Card title="Recent Activity">
                    <ul className={styles.activityList}>
                        <li className={styles.activityItem}>
                            <PenTool size={16} className={styles.icon} />
                            <span>Created "Top 10 AI Tools" blog post</span>
                            <span className={styles.time}>2h ago</span>
                        </li>
                        <li className={styles.activityItem}>
                            <Calendar size={16} className={styles.icon} />
                            <span>Scheduled Instagram carousel</span>
                            <span className={styles.time}>5h ago</span>
                        </li>
                        <li className={styles.activityItem}>
                            <Activity size={16} className={styles.icon} />
                            <span>Analyzed LinkedIn performance</span>
                            <span className={styles.time}>1d ago</span>
                        </li>
                    </ul>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
