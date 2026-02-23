import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

const Button = ({
    children,
    variant = 'primary',
    className,
    type = 'button',
    onClick,
    disabled = false,
    ...props
}) => {
    const variants = {
        primary: 'bg-primary-500 text-white shadow-premium hover:bg-primary-600',
        secondary: 'bg-navy-800 text-white hover:bg-navy-700 dark:bg-navy-700 dark:hover:bg-navy-600',
        outline: 'border-2 border-gray-200 dark:border-navy-800 text-gray-700 dark:text-gray-300 hover:border-primary-500 hover:text-primary-500',
        ghost: 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-navy-800',
        accent: 'bg-accent-500 text-white shadow-lg hover:bg-accent-600',
    };

    return (
        <motion.button
            whileHover={!disabled ? { scale: 1.02, y: -2 } : {}}
            whileTap={!disabled ? { scale: 0.98 } : {}}
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={cn(
                "px-8 py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
