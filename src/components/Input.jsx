import React from 'react';
import { cn } from '../utils/cn';

const Input = React.forwardRef(({
    label,
    icon,
    error,
    type = 'text',
    className,
    ...props
}, ref) => {
    return (
        <div className="w-full space-y-2">
            {label && (
                <label className="block text-xs font-black text-gray-400 uppercase tracking-[0.2em] ml-1">
                    {label}
                </label>
            )}
            <div className="relative group">
                {icon && (
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-500 group-focus-within:scale-110 transition-transform duration-300">
                        {icon}
                    </div>
                )}
                <input
                    ref={ref}
                    type={type}
                    className={cn(
                        "w-full bg-gray-50 dark:bg-navy-950/50 border-2 border-transparent rounded-[1.25rem] px-6 py-4 outline-none transition-all duration-300 font-bold dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500/50",
                        icon && "pl-14",
                        error && "border-rose-500/50 focus:ring-rose-500/10 focus:border-rose-500",
                        className
                    )}
                    {...props}
                />
            </div>
            {error && (
                <p className="text-xs font-bold text-rose-500 ml-1 flex items-center gap-1 animate-shimmer">
                    {error}
                </p>
            )}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
