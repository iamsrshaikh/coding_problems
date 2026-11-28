import React, { useEffect, useRef } from "react";

import styles from "./OtpVerification.module.css";

const OtpInput = ({ otpValue, setOtp }) => {
    const inputRefs = useRef([]);

    useEffect(() => {
        inputRefs.current[0]?.focus();
    }, []);

    const handleChange = (e, index) => {
        const value = e.target.value;

        if (!/^\d*$/.test(value)) {
            return;
        }

        setOtp((prev) => {
            const updated = [...prev];
            updated[index] = value;
            return updated;
        });

        inputRefs.current[index + 1]?.focus();
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace") {
            e.preventDefault();

            if (otpValue[index] === "") {
                inputRefs.current[index - 1]?.focus();
            }
            setOtp((prev) => {
                const updated = [...prev];
                updated[index] = "";
                return updated;
            });
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();

        const pastedData = e.clipboardData.getData('text');

        if (!/^\d*$/.test(pastedData)) return;

        const digits = pastedData.split('');

        if (digits.length > 6) return;

        setOtp((prev) => {
            let updated = [];
            for (let i of prev) {
                if (i !== '')
                    updated.push(i);
            }

            return [...updated, ...digits];

        });

        inputRefs.current[5]?.focus();

    };

    return (
        <div className={styles.inputWrapper}>
            {otpValue.map((digit, index) => (
                <input
                    key={index}
                    type="text"
                    ref={(element) => {
                        inputRefs.current[index] = element;
                    }}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                    aria-label={`OTP Digit ${index + 1}`}
                />
            ))}
        </div>
    );
};

export default OtpInput;
