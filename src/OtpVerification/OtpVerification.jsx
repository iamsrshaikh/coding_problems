import React, { useEffect, useRef, useState } from "react";
import OtpInput from "./OtpInput";

import styles from "./OtpVerification.module.css";

const OtpVerification = () => {
    const [otp, setOtp] = useState(Array(6).fill(""));
    const [seconds, setSeconds] = useState(30);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const verifyTimerRef = useRef(null);


    useEffect(() => {
        let timer = setInterval(
            () => setSeconds((prev) => Math.max(prev - 1, 0)),
            1000,
        );

        return () => clearInterval(timer);
    }, []);


    const handleVerifyOtp = () => {
        if (loading || otp.some((digit) => digit === "")) return;

        setLoading(true);
        setError({});

        verifyTimerRef.current = setTimeout(() => {
            const verified = otp.join("") === "123456";

            if (verified) {
                alert("OTP Verified Successfully!");
                setOtp(Array(6).fill(""));
                setError({});
            } else {
                setError({
                    message: "Wrong OTP! Please enter again.",
                });
            }

            setLoading(false);
        }, 1000);
    };

    const handleResendOtp = () => {
        if (seconds > 0) return;

        clearTimeout(verifyTimerRef.current);

        setLoading(false);
        setOtp(Array(6).fill(""));
        setError({});
        setSeconds(30);

        alert("OTP has been sent successfully!");
    };

    useEffect(() => {
        return () => {
            clearTimeout(verifyTimerRef.current);
        };
    }, []);

    return (
        <div className={styles.container}>
            <div className={styles.heading}>
                <h2>Verify you OTP</h2>
                <h3>Enter the 6-digit verification code</h3>
            </div>

            <OtpInput otpValue={otp} setOtp={setOtp} />
            {error.message && <p className={styles.errorBanner}>{error.message}</p>}

            <div className={styles.buttons}>
                <button
                    disabled={otp.some((digit) => digit === "")}
                    onClick={handleVerifyOtp}
                >
                    {loading ? "Verifying..." : "Verify OTP"}
                </button>

                <p>00:{String(seconds).padStart(2, "0")}</p>

                <button disabled={seconds > 0} onClick={handleResendOtp}>
                    Resend OTP
                </button>
            </div>
        </div>
    );
};

export default OtpVerification;
