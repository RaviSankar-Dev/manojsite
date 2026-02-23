import React from 'react';
import { motion } from 'framer-motion';
import { services } from '../data/mockData';
import * as Icons from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const Services = () => {
    return (
        <div className="py-20 min-h-screen">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mb-24 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-black text-xs uppercase tracking-widest"
                    >
                        Our Ecosystem
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter"
                    >
                        Smarter <span className="text-primary-500">Solutions.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-600 dark:text-gray-400 font-medium leading-relaxed max-w-2xl"
                    >
                        We've digitized every service to ensure you get the highest quality results with the least amount of effort.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={service.id} service={service} index={index} />
                    ))}
                </div>

                {/* Hardware & Infrastructure Showcase */}
                <div className="mt-32 space-y-20">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex-1 space-y-8"
                        >
                            <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                                High-Resolution <span className="text-primary-500">Output.</span>
                            </h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 font-medium leading-relaxed">
                                We don't just print; we reproduce with pixel-perfect accuracy.
                                Our monitors are professionally calibrated to ensure that what you see on screen
                                is exactly what you get on paper.
                            </p>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-navy-800 text-primary-500 flex items-center justify-center">
                                    <Icons.Monitor size={24} />
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-navy-800 text-primary-500 flex items-center justify-center">
                                    <Icons.Printer size={24} />
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-navy-800 text-primary-500 flex items-center justify-center">
                                    <Icons.Cpu size={24} />
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="flex-1"
                        >
                            <div className="card-premium !p-0 overflow-hidden shadow-2xl skew-y-1">
                                <img
                                    src="https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&q=80&w=2070"
                                    alt="Advanced Computing/Monitor setup"
                                    className="w-full h-[350px] object-cover"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Call to Action Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-32 card-premium bg-gradient-to-br from-primary-500 to-primary-700 text-white p-12 md:p-20 text-center overflow-hidden relative"
                >
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                    <div className="relative z-10 space-y-8">
                        <h2 className="text-3xl md:text-5xl font-black tracking-tight">Ready to experience the future of xerox?</h2>
                        <p className="text-primary-100 text-xl max-w-2xl mx-auto font-medium">
                            Join 5,000+ users who have already switched to our smart printing platform.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <Link to="/upload">
                                <button className="btn-premium bg-white text-primary-600 px-12">Get Started Now</button>
                            </Link>
                            <button
                                onClick={() => alert("Connecting to support team...")}
                                className="btn-premium glass text-white px-12 border-white/40"
                            >
                                Contact Support
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

const ServiceCard = ({ service, index }) => {
    const IconComponent = Icons[service.icon] || Icons.HelpCircle;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -12, rotateX: 2, rotateY: 2 }}
            className="perspective card-premium group overflow-hidden border-2 border-transparent hover:border-primary-500/20"
        >
            <div className="relative z-10 space-y-8">
                <div className="w-16 h-16 bg-primary-50 dark:bg-navy-800 text-primary-500 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-primary-500 group-hover:text-white transition-all duration-500 shadow-lg">
                    <IconComponent size={32} />
                </div>
                <div className="space-y-4">
                    <div className="inline-block px-3 py-1 bg-gray-100 dark:bg-navy-800 rounded-lg text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-[0.2em]">
                        {service.category}
                    </div>
                    <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter transition-colors group-hover:text-primary-500">
                        {service.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed">
                        {service.description}
                    </p>
                </div>
                <div className="pt-6 border-t border-gray-100 dark:border-navy-800 flex items-center justify-between">
                    <Link to={service.category === 'Online Services' ? '/booking' : '/upload'} className="text-sm font-black text-primary-500 uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                        Explore Details <Icons.ArrowRight size={16} />
                    </Link>
                    <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-navy-800 flex items-center justify-center text-gray-400 group-hover:bg-primary-500 group-hover:text-white transition-all transform group-hover:scale-110">
                        <Icons.ChevronRight size={18} />
                    </div>
                </div>
            </div>

            {/* Background Accent */}
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-primary-500/5 rounded-full blur-3xl group-hover:bg-primary-500/10 transition-colors" />
        </motion.div>
    );
};

export default Services;
