import React from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaRegClock } from 'react-icons/fa';

const QueueIndicator = () => {
    const waitTime = 12; // mock wait time in minutes
    const activeUsers = 4;
    const progress = (waitTime / 30) * 100; // max wait 30 min for mock

    return (
        <div className="card-premium p-6 space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-500 flex items-center justify-center">
                        <FaUsers />
                    </div>
                    <div>
                        <div className="text-sm font-bold text-gray-500 dark:text-gray-400">Current Queue</div>
                        <div className="font-black text-gray-900 dark:text-white">{activeUsers} Customers</div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-xs font-bold text-primary-500 uppercase tracking-widest">Est. Wait</div>
                    <div className="text-xl font-black text-gray-900 dark:text-white flex items-center gap-2">
                        <FaRegClock className="text-primary-400" /> {waitTime}m
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-gray-400">
                    <span>Shop Status: Normal</span>
                    <span>{progress.toFixed(0)}% Capacity</span>
                </div>
                <div className="h-3 bg-gray-100 dark:bg-navy-800 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-primary-400 to-primary-600 shadow-[0_0_15px_rgba(14,145,233,0.5)]"
                    />
                </div>
            </div>
        </div>
    );
};

export default QueueIndicator;
