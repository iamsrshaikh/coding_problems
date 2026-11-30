import React from 'react';

import styles from "./OrderDashboard.module.css";

const SummaryCard = ({ icon , heading, count }) => {
    return (
        <div className={styles.summaryCard}>
            <div className={styles.summaryData}>
                <div>{icon}</div>
                <span>{heading}</span>
                <span>{count}</span>
            </div>
        </div>
    )
}

export default SummaryCard;