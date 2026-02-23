import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';

const StatCounter = ({ value, label, suffix = "" }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = parseInt(value);
            if (start === end) return;

            let totalMiliseconds = 2000;
            let incrementTime = (totalMiliseconds / end) > 10 ? (totalMiliseconds / end) : 10;

            let timer = setInterval(() => {
                start += 1;
                setDisplayValue(start);
                if (start === end) clearInterval(timer);
            }, incrementTime);

            return () => clearInterval(timer);
        }
    }, [isInView, value]);

    return (
        <div ref={ref} className="text-center p-6 card-premium">
            <div className="text-4xl md:text-5xl font-black text-primary-500 mb-2">
                {displayValue}{suffix}
            </div>
            <div className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">{label}</div>
        </div>
    );
};

export default StatCounter;
