import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-4">
            <div className="relative w-16 h-16">
                <motion.div
                    className="absolute inset-0 border-4 border-primary-500/20 rounded-full"
                />
                <motion.div
                    className="absolute inset-0 border-4 border-t-primary-500 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
            </div>
            <p className="text-xs font-black text-primary-500 uppercase tracking-[0.2em] animate-pulse">
                Initializing System...
            </p>
        </div>
    );
};

export default LoadingSpinner;
