import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaComments, FaTimes, FaPaperPlane, FaUserTie } from 'react-icons/fa';

const ChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed bottom-6 right-6 z-[60] hidden md:block">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 50, x: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 50, x: 20 }}
                        className="card-premium !p-0 w-96 mb-6 shadow-2xl overflow-hidden border-primary-500/20"
                    >
                        {/* Header */}
                        <div className="bg-primary-500 p-6 text-white flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center border border-white/30 text-xl">
                                    <FaUserTie />
                                </div>
                                <div>
                                    <div className="font-black tracking-tight">Support Hero</div>
                                    <div className="text-xs text-primary-100 flex items-center gap-1">
                                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Online and ready to help
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white transition-colors">
                                <FaTimes />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-6 h-80 bg-gray-50 dark:bg-navy-950 overflow-y-auto space-y-4">
                            <div className="flex gap-2">
                                <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-navy-800 text-primary-500 flex items-center justify-center shrink-0">
                                    <FaUserTie />
                                </div>
                                <div className="bg-white dark:bg-navy-900 px-4 py-2 rounded-2xl rounded-tl-none shadow-sm text-sm font-medium dark:text-gray-300">
                                    Hi there! 👋 How can I assist you with your printing or online application today?
                                </div>
                            </div>
                        </div>

                        {/* Input */}
                        <div className="p-4 bg-white dark:bg-navy-900 border-t border-gray-100 dark:border-navy-800">
                            <div className="flex items-center gap-2 bg-gray-50 dark:bg-navy-800 px-4 py-2 rounded-xl">
                                <input
                                    type="text"
                                    placeholder="Type a message..."
                                    className="bg-transparent flex-grow outline-none text-sm font-medium dark:text-white"
                                />
                                <button className="text-primary-500 hover:scale-110 transition-transform">
                                    <FaPaperPlane />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-3xl shadow-premium hover:shadow-2xl transition-all"
            >
                {isOpen ? <FaTimes /> : <FaComments />}
            </motion.button>
        </div>
    );
};

export default ChatWidget;
