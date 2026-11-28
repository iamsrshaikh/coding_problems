import React, { useEffect } from "react";

import styles from "./ProgressBar.module.css";

const ProgressComponent = ({ value, onComplete }) => {
    const clampedValue = Math.min(100, Math.max(0, Number(value)));

    useEffect(() => {
        if (clampedValue >= 100 && onComplete) {
            onComplete();
        }
    }, [clampedValue, onComplete]);
    
    return (
        <div
            className={styles.progressTrack}
            role="progressbar"
            aria-valuemin={0}
            aria-valuenow={clampedValue}
            aria-valuemax={100}
            aria-label="Task Completion Progress"
        >
            <span style={{ color: clampedValue > 49 ? "#ffffff" : "#111827" }} className={styles.progressLabel}>{Math.round(clampedValue)}%</span>

            <div
                className={styles.progressFill}
                style={{
                    transform: `translateX(${clampedValue  - 100}%)`,
                }}
            />
        </div>
    );
};

export default ProgressComponent;
