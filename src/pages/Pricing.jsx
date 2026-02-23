import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { pricingData } from '../data/mockData';
import { FaCalculator, FaTags, FaInfoCircle, FaFileAlt, FaMagic, FaCheck, FaTimes } from 'react-icons/fa';
import Button from '../components/Button';

const Pricing = () => {
    const [pages, setPages] = useState(1);
    const [type, setType] = useState('bw');
    const [total, setTotal] = useState(2);

    useEffect(() => {
        const rate = type === 'bw' ? 2 : 10;
        setTotal(pages * rate);
    }, [pages, type]);

    return (
        <div className="py-20 min-h-screen">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-black text-xs uppercase tracking-widest"
                    >
                        <FaTags /> No Hidden Fees
                    </motion.div>
                    <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter">
                        Simple, Honest <span className="text-primary-500">Rates.</span>
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 text-xl font-medium leading-relaxed">
                        Top-quality printing at startup-friendly prices. Use our real-time estimator to calculate your project cost instantly.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Rate Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="card-premium !p-0 overflow-hidden"
                    >
                        <div className="p-10 border-b border-gray-100 dark:border-navy-800 bg-gray-50/50 dark:bg-navy-900/50 flex items-center justify-between">
                            <h3 className="text-2xl font-black dark:text-white tracking-tight">Standard Rates</h3>
                            <div className="flex items-center gap-2 text-primary-500 font-bold text-sm bg-primary-100 dark:bg-primary-900/30 px-4 py-1.5 rounded-full">
                                <FaInfoCircle /> 2024 Pricing
                            </div>
                        </div>
                        <div className="divide-y divide-gray-100 dark:divide-navy-800">
                            {pricingData.map((item, idx) => (
                                <div key={idx} className="p-8 flex items-center justify-between hover:bg-primary-50 dark:hover:bg-navy-800/50 transition-colors group">
                                    <div className="space-y-1">
                                        <div className="text-xl font-black text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors">{item.item}</div>
                                        <div className="text-sm text-gray-400 font-bold uppercase tracking-widest">{item.detail}</div>
                                    </div>
                                    <div className="text-primary-600 dark:text-primary-400 font-black text-2xl tracking-tighter">{item.price}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Advanced Calculator */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="card-premium p-10 lg:sticky top-32 space-y-10 bg-navy-900 text-white border-none shadow-2xl"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-primary-500 rounded-2xl flex items-center justify-center text-2xl shadow-lg">
                                <FaCalculator />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black tracking-tight uppercase">Live Estimator</h3>
                                <p className="text-primary-300 font-bold text-xs uppercase tracking-[0.2em]">Real-time Calculation Engine</p>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-4">
                                <label className="flex items-center justify-between text-xs font-black text-gray-400 uppercase tracking-widest">
                                    <span>Number of Pages</span>
                                    <span className="text-primary-400 font-black">{pages} Pages</span>
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="500"
                                    value={pages}
                                    onChange={(e) => setPages(parseInt(e.target.value))}
                                    className="w-full h-2 bg-navy-800 rounded-lg appearance-none cursor-pointer accent-primary-500"
                                />
                                <div className="flex justify-between text-[10px] font-black text-gray-600">
                                    <span>1</span>
                                    <span>250</span>
                                    <span>500+</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest">Printing Atmosphere</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        onClick={() => setType('bw')}
                                        className={`p-6 rounded-2xl border-2 transition-all font-black flex flex-col items-center gap-3 ${type === 'bw' ? 'border-primary-500 bg-primary-500 shadow-lg scale-105' : 'border-navy-800 bg-navy-950 text-gray-500 hover:border-gray-700'}`}
                                    >
                                        <FaFileAlt className="text-2xl" />
                                        <span>B&W Minimal</span>
                                    </button>
                                    <button
                                        onClick={() => setType('color')}
                                        className={`p-6 rounded-2xl border-2 transition-all font-black flex flex-col items-center gap-3 ${type === 'color' ? 'border-primary-500 bg-primary-500 shadow-lg scale-105' : 'border-navy-800 bg-navy-950 text-gray-500 hover:border-gray-700'}`}
                                    >
                                        <FaMagic className="text-2xl" />
                                        <span>Full Color</span>
                                    </button>
                                </div>
                            </div>

                            <div className="pt-10 mt-10 border-t border-white/10 space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <span className="text-gray-400 font-bold text-sm block">Subtotal Estimate</span>
                                        <div className="flex items-center gap-2">
                                            {pages > 100 && <span className="text-[10px] font-black bg-emerald-500 px-2 py-0.5 rounded text-white uppercase tracking-widest">Bulk Applied</span>}
                                            <span className="text-primary-400 text-xs font-bold uppercase tracking-widest">Priority Handling inc.</span>
                                        </div>
                                    </div>
                                    <motion.div
                                        key={total}
                                        initial={{ scale: 1.2, color: '#38abf8' }}
                                        animate={{ scale: 1, color: '#fff' }}
                                        className="text-6xl font-black tracking-tighter"
                                    >
                                        ₹{total}
                                    </motion.div>
                                </div>

                                <Link to="/upload" className="block">
                                    <button className="w-full py-5 text-lg shadow-xl btn-premium bg-primary-500 text-white">
                                        Proceed to Uploader <FaMagic />
                                    </button>
                                </Link>

                                <div className="flex items-center justify-center gap-6 mt-8">
                                    <Benefit icon={<FaCheck />} text="Instant Receipt" />
                                    <Benefit icon={<FaCheck />} text="Cloud Preview" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Trust & Hardware Section */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-32 card-premium !p-0 overflow-hidden"
                >
                    <div className="flex flex-col lg:flex-row">
                        <div className="flex-1 p-12 lg:p-20 space-y-8">
                            <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                                Premium Hardware. <br />
                                <span className="text-primary-500">Professional Results.</span>
                            </h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 font-medium leading-relaxed">
                                We invest in the world's most advanced printing technology so you don't have to.
                                Our rates include access to industrial-grade infrastructure that delivers
                                consistent quality, every single time.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-500 flex items-center justify-center">
                                        <FaCheck />
                                    </div>
                                    <span className="font-bold text-gray-700 dark:text-gray-300">Calibrated Colors</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-500 flex items-center justify-center">
                                        <FaCheck />
                                    </div>
                                    <span className="font-bold text-gray-700 dark:text-gray-300">Luxury Paper Stock</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 h-[400px] lg:h-auto">
                            <img
                                src="https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=2070"
                                alt="High-End Printer Detail"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

const Benefit = ({ icon, text }) => (
    <div className="flex items-center gap-2 text-gray-500 text-[10px] font-black uppercase tracking-widest">
        <div className="w-4 h-4 rounded-full bg-primary-500/20 text-primary-500 flex items-center justify-center text-[8px]">
            {icon}
        </div>
        {text}
    </div>
);

export default Pricing;
