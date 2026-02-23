import React from 'react';
import { cn } from '../utils/cn';

const Skeleton = ({ className, ...props }) => {
    return (
        <div
            className={cn(
                "animate-pulse-soft bg-gray-100 dark:bg-navy-800 rounded-xl",
                className
            )}
            {...props}
        />
    );
};

export default Skeleton;
