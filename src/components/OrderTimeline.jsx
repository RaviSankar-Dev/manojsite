import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaSpinner, FaCloudUploadAlt, FaPrint, FaRegHandshake } from 'react-icons/fa';

const steps = [
    { id: 1, title: 'Upload Received', time: '10:30 AM', icon: <FaCloudUploadAlt />, status: 'complete' },
    { id: 2, title: 'Quality Check', time: '10:32 AM', icon: <FaCheckCircle />, status: 'complete' },
    { id: 3, title: 'In Printing Queue', time: 'Estimation: 5m', icon: <FaSpinner className="animate-spin" />, status: 'active' },
    { id: 4, title: 'Ready for Collection', time: '--', icon: <FaPrint />, status: 'upcoming' },
    { id: 5, title: 'Handed Over', time: '--', icon: <FaRegHandshake />, status: 'upcoming' },
];

const OrderTimeline = () => {
    return (
        <div className="card-premium p-8 space-y-8">
            <h3 className="text-xl font-black dark:text-white mb-6 tracking-tight">Track Your Recent Order</h3>
            <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-1 bg-gray-100 dark:bg-navy-800 rounded-full" />

                <div className="space-y-8 relative z-10">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.2 }}
                            className="flex items-start gap-6"
                        >
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-lg shrink-0 ${step.status === 'complete' ? 'bg-emerald-500 text-white' :
                                    step.status === 'active' ? 'bg-primary-500 text-white animate-pulse' :
                                        'bg-gray-200 dark:bg-navy-800 text-gray-400'
                                }`}>
                                {step.icon}
                            </div>
                            <div className="pt-1">
                                <div className={`font-black text-lg ${step.status === 'upcoming' ? 'text-gray-400' : 'text-gray-900 dark:text-white'}`}>
                                    {step.title}
                                </div>
                                <div className="text-sm font-bold text-gray-500 dark:text-gray-500 uppercase tracking-widest">
                                    {step.time}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default OrderTimeline;
