import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MobileBottomNav from '../components/MobileBottomNav';
import ParticleBackground from '../components/ParticleBackground';
import ChatWidget from '../components/ChatWidget';
import { motion, AnimatePresence } from 'framer-motion';

const MainLayout = () => {
    return (
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
            <ParticleBackground />
            <Navbar />
            <main className="flex-grow pt-20 relative z-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={window.location.pathname}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                        <Outlet />
                    </motion.div>
                </AnimatePresence>
            </main>
            <Footer />
            <MobileBottomNav />
            <ChatWidget />
        </div>
    );
};

export default MainLayout;
