import React from 'react';
import styles from './Card.module.css';

const Card = ({ title, children, className = '' }) => {
    return (
        <div className={`${styles.card} ${className}`}>
            {title && <div className={styles.header}>{title}</div>}
            <div className={styles.body}>{children}</div>
        </div>
    );
};

export default Card;
