import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCloudUploadAlt, FaFilePdf, FaCheckCircle, FaTrashAlt, FaIdCard, FaCalculator, FaInfoCircle } from 'react-icons/fa';
import Button from '../components/Button';
import QueueIndicator from '../components/QueueIndicator';
import OrderTimeline from '../components/OrderTimeline';

const Upload = () => {
    const [file, setFile] = useState(null);
    const [isStudent, setIsStudent] = useState(false);
    const [options, setOptions] = useState({
        color: 'bw',
        sides: 'single',
        copies: 1,
        pageSize: 'a4'
    });
    const [isOrdered, setIsOrdered] = useState(false);

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        if (selected) setFile(selected);
    };

    const calculateTotal = () => {
        const baseRate = options.color === 'bw' ? 2 : 10;
        const discount = isStudent ? 0.2 : 0;
        const subtotal = baseRate * options.copies * 1; // mock 1 page count
        return (subtotal - (subtotal * discount)).toFixed(2);
    };

    const handlePlaceOrder = () => {
        if (!file) {
            alert("Please select a file first");
            return;
        }
        setIsOrdered(true);
    };

    if (isOrdered) {
        return (
            <div className="py-24 min-h-screen flex items-center justify-center container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="card-premium p-16 text-center space-y-8 border-emerald-500/20 max-w-2xl w-full"
                >
                    <div className="w-24 h-24 bg-emerald-500 text-white rounded-full mx-auto flex items-center justify-center text-5xl shadow-xl animate-bounce">
                        <FaCheckCircle />
                    </div>
                    <div>
                        <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-4">Order Received!</h2>
                        <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">
                            Your document <span className="text-primary-500 font-black">{file?.name}</span> has been uploaded.
                            Our team is already processing your print.
                        </p>
                    </div>
                    <div className="p-6 bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl">
                        <p className="text-emerald-700 dark:text-emerald-400 font-bold">
                            Estimated pickup in <span className="font-black">5-10 minutes</span>.
                        </p>
                    </div>
                    <div className="pt-4 flex justify-center gap-4">
                        <Button variant="outline" onClick={() => setIsOrdered(false)}>Back to Uploader</Button>
                        <Link to="/"><Button>Home</Button></Link>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="py-12 min-h-screen">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left Column: Form */}
                    <div className="flex-grow space-y-8">
                        <section className="space-y-4">
                            <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
                                Smart <span className="text-primary-500">Uploader</span>
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400 font-medium">
                                Upload your documents and configure your print settings in seconds.
                            </p>
                        </section>

                        {/* File Drop Area */}
                        <div className="card-premium !p-0 overflow-hidden border-2 border-dashed border-gray-200 dark:border-navy-800 hover:border-primary-500/50 transition-colors">
                            <div className="p-12 text-center space-y-6">
                                <AnimatePresence mode="wait">
                                    {!file ? (
                                        <motion.div
                                            key="empty"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="space-y-6"
                                        >
                                            <div className="w-20 h-20 bg-primary-50 dark:bg-primary-900/20 text-primary-500 rounded-3xl mx-auto flex items-center justify-center text-4xl shadow-lg">
                                                <FaCloudUploadAlt />
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-black dark:text-white mb-2">Select your file</h3>
                                                <p className="text-gray-500 font-medium">Drag and drop or click to browse</p>
                                                <p className="text-xs text-gray-400 mt-2 uppercase tracking-widest font-bold">PDF, DOCX, PNG, JPG (Max 50MB)</p>
                                            </div>
                                            <input type="file" className="hidden" id="doc-upload" onChange={handleFileChange} />
                                            <button
                                                onClick={() => document.getElementById('doc-upload').click()}
                                                className="btn-premium bg-primary-500 text-white mx-auto px-12"
                                            >
                                                Choose File
                                            </button>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="selected"
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="flex flex-col items-center gap-6"
                                        >
                                            <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/20 text-emerald-500 rounded-3xl flex items-center justify-center text-4xl shadow-lg">
                                                <FaFilePdf />
                                            </div>
                                            <div className="space-y-1">
                                                <h3 className="text-2xl font-black dark:text-white">{file.name}</h3>
                                                <p className="text-emerald-500 font-bold flex items-center justify-center gap-2">
                                                    <FaCheckCircle /> Ready to process
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => setFile(null)}
                                                className="text-rose-500 font-bold text-sm hover:underline flex items-center gap-2"
                                            >
                                                <FaTrashAlt /> Remove file
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Options Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="card-premium space-y-6">
                                <h3 className="text-xl font-black dark:text-white">Print Configuration</h3>
                                <div className="space-y-4">
                                    <OptionItem
                                        label="Color Mode"
                                        options={[{ v: 'bw', l: 'B&W' }, { v: 'color', l: 'Color' }]}
                                        value={options.color}
                                        onChange={(v) => setOptions({ ...options, color: v })}
                                    />
                                    <OptionItem
                                        label="Sided"
                                        options={[{ v: 'single', l: 'Single' }, { v: 'double', l: 'Double' }]}
                                        value={options.sides}
                                        onChange={(v) => setOptions({ ...options, sides: v })}
                                    />
                                    <div>
                                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Copies</label>
                                        <input
                                            type="number"
                                            min="1"
                                            value={options.copies}
                                            onChange={(e) => setOptions({ ...options, copies: parseInt(e.target.value) || 1 })}
                                            className="w-full bg-gray-50 dark:bg-navy-800 border-none rounded-xl px-4 py-3 font-bold text-primary-600 outline-none focus:ring-2 focus:ring-primary-500"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="card-premium space-y-6">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xl font-black dark:text-white">Student Perk</h3>
                                    <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${isStudent ? 'bg-emerald-500 text-white' : 'bg-gray-100 dark:bg-navy-800 text-gray-500'}`}>
                                        {isStudent ? 'Activated' : 'Inactive'}
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500 font-medium">Upload your Student ID to get up to 20% discount on every order.</p>
                                <button
                                    onClick={() => setIsStudent(!isStudent)}
                                    className={`w-full py-4 rounded-2xl border-2 border-dashed flex items-center justify-center gap-3 font-bold transition-all ${isStudent ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-gray-200 dark:border-navy-800 text-gray-400 hover:border-primary-300'}`}
                                >
                                    <FaIdCard className="text-xl" />
                                    {isStudent ? 'ID Verified Successfully' : 'Upload Student ID'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Status & Price */}
                    <div className="lg:w-96 space-y-8">
                        <section className="space-y-6">
                            <QueueIndicator />

                            <div className="card-premium bg-gradient-to-br from-primary-500 to-primary-700 text-white p-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <FaCalculator className="text-2xl" />
                                    <h3 className="text-xl font-black tracking-tight">Order Summary</h3>
                                </div>
                                <div className="space-y-3 pb-6 mb-6 border-b border-white/20">
                                    <div className="flex justify-between font-bold opacity-80">
                                        <span>Base Price</span>
                                        <span>₹{(options.color === 'bw' ? 2 : 10) * options.copies}</span>
                                    </div>
                                    {isStudent && (
                                        <div className="flex justify-between font-bold text-emerald-300">
                                            <span>Student Discount (20%)</span>
                                            <span>-₹{((options.color === 'bw' ? 2 : 10) * options.copies * 0.2).toFixed(2)}</span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex items-end justify-between">
                                    <div className="font-bold opacity-80">Final Total</div>
                                    <div className="text-4xl font-black">₹{calculateTotal()}</div>
                                </div>
                                <button
                                    onClick={handlePlaceOrder}
                                    className="w-full mt-8 bg-white text-primary-600 py-4 rounded-2xl font-black shadow-xl hover:scale-[1.02] transition-transform"
                                >
                                    Place Print Order
                                </button>
                                <div className="mt-4 flex items-center gap-2 justify-center opacity-60 text-xs font-bold">
                                    <FaInfoCircle /> Priority processing included
                                </div>
                            </div>

                            <OrderTimeline />
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

const OptionItem = ({ label, options, value, onChange }) => (
    <div>
        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">{label}</label>
        <div className="grid grid-cols-2 gap-2">
            {options.map((opt) => (
                <button
                    key={opt.v}
                    onClick={() => onChange(opt.v)}
                    className={`py-3 rounded-xl font-bold transition-all ${value === opt.v ? 'bg-primary-500 text-white shadow-lg' : 'bg-gray-50 dark:bg-navy-800 text-gray-500 hover:bg-gray-100'}`}
                >
                    {opt.l}
                </button>
            ))}
        </div>
    </div>
);

export default Upload;
