import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, addDays, startOfToday, isSameDay } from 'date-fns';
import { FaCalendarAlt, FaClock, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import Button from '../components/Button';
import { timeSlots } from '../data/mockData';
import QueueIndicator from '../components/QueueIndicator';
import OrderTimeline from '../components/OrderTimeline';

const Booking = () => {
    const [selectedDate, setSelectedDate] = useState(startOfToday());
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [isBooked, setIsBooked] = useState(false);

    const days = Array.from({ length: 7 }, (_, i) => addDays(startOfToday(), i));

    // Mocking availability logic for SaaS feel
    const getSlotStatus = (time) => {
        const hash = time.length + selectedDate.getDate();
        if (hash % 5 === 0) return 'unavailable';
        if (hash % 3 === 0) return 'busy';
        return 'available';
    };

    const handleBooking = () => {
        if (selectedSlot) {
            setIsBooked(true);
        }
    };

    return (
        <div className="py-12 min-h-screen">
            <div className="container mx-auto px-6">
                <section className="max-w-6xl mx-auto space-y-12">
                    <div className="text-center space-y-4">
                        <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
                            Priority <span className="text-primary-500">Booking</span>
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 font-medium max-w-2xl mx-auto">
                            Skip the queue for online applications or expert assistance. Choose a time that works for you.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="md:col-span-2 card-premium !p-0 overflow-hidden shadow-2xl relative"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=2070"
                                alt="Professional Service Environment"
                                className="w-full h-[350px] object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent flex items-end p-8">
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black text-white">Your Dedicated Entry Point.</h3>
                                    <p className="text-white/70 font-medium">Skip the queue with our physical Priority Lanes, reserved exclusively for digital bookings.</p>
                                </div>
                            </div>
                        </motion.div>
                        <div className="space-y-8">
                            <QueueIndicator />
                            <OrderTimeline />
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {!isBooked ? (
                            <motion.div
                                key="booking-form"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.05 }}
                                className="space-y-10"
                            >
                                {/* Date Selection */}
                                <div className="card-premium p-8">
                                    <h3 className="text-xl font-black dark:text-white mb-8 flex items-center gap-3">
                                        <FaCalendarAlt className="text-primary-500" /> Select Date
                                    </h3>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
                                        {days.map((day) => (
                                            <button
                                                key={day.toString()}
                                                onClick={() => setSelectedDate(day)}
                                                className={`p-5 rounded-2xl flex flex-col items-center gap-2 transition-all duration-300 border-2 ${isSameDay(selectedDate, day)
                                                    ? 'border-primary-500 bg-primary-500 text-white shadow-premium scale-105'
                                                    : 'border-transparent bg-gray-50 dark:bg-navy-900 text-gray-500 dark:text-gray-400 hover:border-primary-500/30'
                                                    }`}
                                            >
                                                <span className="text-xs font-black uppercase tracking-widest opacity-60">
                                                    {format(day, 'eee')}
                                                </span>
                                                <span className="text-2xl font-black">{format(day, 'd')}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Slot Selection */}
                                <div className="card-premium p-8">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                                        <h3 className="text-xl font-black dark:text-white flex items-center gap-3">
                                            <FaClock className="text-primary-500" /> Available Slots
                                        </h3>
                                        <div className="flex items-center gap-4">
                                            <Legend color="bg-primary-500" label="Free" />
                                            <Legend color="bg-amber-500" label="Busy" />
                                            <Legend color="bg-gray-300 dark:bg-navy-700" label="Full" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                        {timeSlots.map((slot) => {
                                            const status = getSlotStatus(slot);
                                            const isSelected = selectedSlot === slot;

                                            return (
                                                <button
                                                    key={slot}
                                                    disabled={status === 'unavailable'}
                                                    onClick={() => setSelectedSlot(slot)}
                                                    className={`p-5 rounded-2xl font-black transition-all border-2 flex flex-col items-center gap-1 ${isSelected
                                                        ? 'border-primary-500 bg-primary-500 text-white shadow-premium scale-105'
                                                        : status === 'available'
                                                            ? 'border-transparent bg-gray-50 dark:bg-navy-900 text-gray-700 dark:text-gray-300 hover:border-primary-500/30'
                                                            : status === 'busy'
                                                                ? 'border-amber-500/30 bg-amber-50 dark:bg-amber-900/10 text-amber-600'
                                                                : 'bg-gray-100 dark:bg-navy-800 text-gray-400 dark:text-gray-600 cursor-not-allowed opacity-50'
                                                        }`}
                                                >
                                                    <span className="text-lg">{slot}</span>
                                                    <span className="text-[10px] uppercase tracking-tighter opacity-60">
                                                        {status === 'available' ? 'Priority Free' : status === 'busy' ? 'Near Cap' : 'No Openings'}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="flex justify-center pt-6">
                                    <button
                                        disabled={!selectedSlot}
                                        onClick={handleBooking}
                                        className="btn-premium bg-primary-500 text-white min-w-[300px] py-5 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed"
                                    >
                                        Confirm Priority Slot <FaCheckCircle />
                                    </button>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="card-premium p-16 text-center space-y-8 border-emerald-500/20"
                            >
                                <div className="w-24 h-24 bg-emerald-500 text-white rounded-full mx-auto flex items-center justify-center text-5xl shadow-xl animate-bounce">
                                    <FaCheckCircle />
                                </div>
                                <div>
                                    <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-4">Slot Confirmed!</h2>
                                    <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">
                                        Your priority arrival time: <span className="text-emerald-500 font-black">{selectedSlot}</span> on <span className="text-primary-500 font-black">{format(selectedDate, 'PPP')}</span>
                                    </p>
                                </div>
                                <div className="p-6 bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl inline-block">
                                    <p className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-2">
                                        <FaExclamationCircle /> No need to wait. Show this confirmation at the counter.
                                    </p>
                                </div>
                                <div className="pt-4">
                                    <Button variant="outline" onClick={() => setIsBooked(false)}>Done</Button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </section>
            </div>
        </div>
    );
};

const Legend = ({ color, label }) => (
    <div className="flex items-center gap-2">
        <div className={`w-3 h-3 rounded-full ${color}`} />
        <span className="text-xs font-black text-gray-500 uppercase tracking-widest">{label}</span>
    </div>
);

export default Booking;
