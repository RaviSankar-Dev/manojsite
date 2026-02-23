import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FaPrint } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle';
import { cn } from '../utils/cn';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Upload', path: '/upload' },
        { name: 'Booking', path: '/booking' },
    ];

    return (
        <nav className={cn(
            "fixed w-full z-50 transition-all duration-300",
            scrolled ? "py-3 glass shadow-glass" : "py-5 bg-transparent"
        )}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-gradient-to-br from-primary-400 to-primary-600 p-2.5 rounded-xl text-white group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                        <FaPrint className="text-xl" />
                    </div>
                    <span className="text-2xl font-black tracking-tight dark:text-white">
                        Sai Manasa <span className="text-primary-500">Internet</span>
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="flex items-center gap-6 glass px-6 py-2 rounded-2xl border-white/20">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={cn(
                                    "text-sm font-bold transition-all duration-300 hover:text-primary-500",
                                    location.pathname === link.path ? "text-primary-600 dark:text-primary-400" : "text-gray-600 dark:text-gray-300"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <Link to="/auth">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-primary-500 text-white px-8 py-2.5 rounded-xl text-sm font-bold shadow-premium hover:bg-primary-600 btn-transition"
                            >
                                Sign In
                            </motion.button>
                        </Link>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden flex items-center gap-4">
                    <ThemeToggle />
                    <button className="text-2xl text-primary-900 dark:text-white" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <HiX /> : <HiMenuAlt3 />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-t border-white/20 absolute w-full"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-gray-700 dark:text-gray-200 font-bold hover:text-primary-600 text-lg"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link to="/auth" onClick={() => setIsOpen(false)}>
                                <button className="w-full bg-primary-500 text-white py-4 rounded-2xl font-bold shadow-lg">
                                    Get Started
                                </button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
