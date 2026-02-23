import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaShapes, FaFileUpload, FaCalendarCheck, FaTags } from 'react-icons/fa';
import { cn } from '../utils/cn';

const MobileBottomNav = () => {
    const location = useLocation();

    const navItems = [
        { name: 'Home', path: '/', icon: <FaHome /> },
        { name: 'Services', path: '/services', icon: <FaShapes /> },
        { name: 'Upload', path: '/upload', icon: <FaFileUpload /> },
        { name: 'Booking', path: '/booking', icon: <FaCalendarCheck /> },
        { name: 'Pricing', path: '/pricing', icon: <FaTags /> },
    ];

    return (
        <div className="md:hidden fixed bottom-6 left-6 right-6 z-50">
            <div className="glass shadow-2xl rounded-2xl flex items-center justify-between p-2">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={cn(
                                "flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300",
                                isActive ? "bg-primary-500 text-white shadow-lg scale-110" : "text-gray-500 dark:text-gray-400"
                            )}
                        >
                            <span className="text-xl">{item.icon}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default MobileBottomNav;
