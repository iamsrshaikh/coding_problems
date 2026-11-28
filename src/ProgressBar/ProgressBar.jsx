import React, { useEffect, useState } from 'react'

import ProgressComponent from './ProgressComponent'

import styles from "./ProgressBar.module.css";

const ProgressBar = () => {
    const [progress, setProgress] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        if (!isRunning) return;

        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval)
                    setIsRunning(false)
                    return 100;
                }
                return prev + 1;
            })
        }, 70)

        return () => clearInterval(interval);

    }, [isRunning, progress])

    const handleReset = () => {
        setIsRunning(false);
        setProgress(0)
    }

    return (
        <div className={styles.progressContainer}>
            <ProgressComponent value={progress} onComplete={() => alert('Progress Complete')} />

            <div className={styles.actions}>
                <button onClick={() => setIsRunning(true)} disabled={isRunning || progress >= 100}>Start</button>
                <button onClick={() => setIsRunning(false)} disabled={!isRunning}>Pause</button>
                <button onClick={handleReset}>Reset</button>
            </div>
        </div>
    )
}

export default ProgressBar