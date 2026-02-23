import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import StatCounter from '../components/StatCounter';
import FAQAccordion from '../components/FAQAccordion';
import { FaCloudUploadAlt, FaRocket, FaArrowRight, FaShieldAlt, FaLightbulb, FaPlus, FaMagic } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="relative space-y-32 pb-32">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="flex-1 text-center lg:text-left space-y-10"
                        >
                            <div className="space-y-6">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary-500/20 text-primary-600 dark:text-primary-400 font-bold text-sm"
                                >
                                    <FaRocket className="animate-pulse" /> The Next-Gen Printing Hub
                                </motion.div>
                                <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white leading-[1.1] tracking-tight">
                                    Upload from Home. <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-700">
                                        Collect with Speed.
                                    </span>
                                </h1>
                                <p className="max-w-xl mx-auto lg:mx-0 text-xl text-gray-600 dark:text-gray-400 font-medium leading-relaxed">
                                    Experience the first digital-first xerox and online services platform.
                                    Smart queuing, instant uploads, and priority booking for the modern age.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
                                <Link to="/upload">
                                    <button className="btn-premium bg-primary-500 text-white min-w-[200px]">
                                        Start Uploading <FaCloudUploadAlt className="text-xl" />
                                    </button>
                                </Link>
                                <Link to="/services">
                                    <button className="btn-premium glass dark:text-white min-w-[200px]">
                                        Explore Services <FaArrowRight />
                                    </button>
                                </Link>
                            </div>

                            <div className="pt-10 grid grid-cols-2 sm:grid-cols-4 gap-8">
                                <StatCounter value="15" label="Active Orders" suffix="+" />
                                <StatCounter value="98" label="Satisfaction" suffix="%" />
                                <StatCounter value="250" label="Daily Prints" suffix="+" />
                                <StatCounter value="5" label="Min Wait Time" suffix="m" />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="flex-1 relative"
                        >
                            <div className="relative z-10 group">
                                <div className="absolute -inset-4 bg-gradient-to-tr from-primary-500 to-primary-700 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
                                <div className="relative card-premium !p-0 overflow-hidden border-white/20 shadow-2xl skew-y-3 lg:skew-y-0 lg:-rotate-3 hover:rotate-0 transition-all duration-700 aspect-[4/3]">
                                    <img
                                        src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2070"
                                        alt="Modern Digital Workspace"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent opacity-60" />
                                    <div className="absolute bottom-8 left-8 right-8 p-6 glass rounded-2xl border-white/20 backdrop-blur-md">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center text-white text-xl">
                                                <FaShieldAlt />
                                            </div>
                                            <div>
                                                <div className="font-black text-white text-lg">Secure & Encrypted</div>
                                                <div className="text-white/70 text-sm font-medium">Automatic file purging on collection</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Accents */}
                            <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
                            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-primary-700/10 rounded-full blur-3xl animate-pulse delay-700" />
                        </motion.div>
                    </div>
                </div>
            </section>


            {/* Trust & Security */}
            <section className="container mx-auto px-6">
                <div className="card-premium bg-gradient-to-br from-navy-800 to-navy-950 text-white p-12 md:p-20 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl -mr-48 -mt-48" />
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                        <div className="space-y-8">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-3xl text-primary-400 shadow-xl">
                                <FaShieldAlt />
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black leading-tight">
                                Privacy mode is always <span className="text-primary-400">ON.</span>
                            </h2>
                            <p className="text-gray-400 text-lg leading-relaxed">
                                Your documents are your business. Our automated system marks files for deletion the second you collect your print. No manual storage, no human eyes on your data.
                            </p>
                            <div className="flex gap-4">
                                <Link to="/upload">
                                    <button className="btn-premium bg-white text-navy-950">
                                        Get Started <FaArrowRight />
                                    </button>
                                </Link>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <TrustPoint icon={<FaLightbulb />} title="Smart Count" desc="Auto page detection" />
                            <TrustPoint icon={<FaRocket />} title="Turbo Print" desc="Instant processing" />
                            <TrustPoint icon={<FaShieldAlt />} title="End-to-End" desc="SSL Encrypted" />
                            <TrustPoint icon={<FaCloudUploadAlt />} title="Paperless" desc="Digital receipts" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Hardware Showcase */}
            <section className="py-24 bg-gray-50 dark:bg-navy-900/50">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex-1 space-y-8"
                        >
                            <div className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-black text-xs uppercase tracking-widest">
                                Industrial Grade
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
                                High-Speed <span className="text-primary-500">Precision.</span>
                            </h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 font-medium leading-relaxed">
                                Our facility is equipped with the latest industrial printing technology.
                                From high-volume monochrome prints to color-accurate wide formats,
                                we ensure every dot is perfectly placed.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-bold">
                                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center text-xs">✓</div>
                                    Ultra-fast 120 PPM printing
                                </li>
                                <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-bold">
                                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center text-xs">✓</div>
                                    2400 DPI professional resolution
                                </li>
                            </ul>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex-1"
                        >
                            <div className="card-premium !p-0 overflow-hidden shadow-2xl skew-y-2 hover:skew-y-0 transition-transform duration-700">
                                <img
                                    src="https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=2070"
                                    alt="Industrial Printer"
                                    className="w-full h-[400px] object-cover"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Staff Interaction Section */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex-1 space-y-8"
                        >
                            <div className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-black text-xs uppercase tracking-widest">
                                Human-Ready
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
                                Personalized <span className="text-primary-500">Expertise.</span>
                            </h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 font-medium leading-relaxed">
                                Technology is better with a human touch. Our dedicated staff is always on-site
                                to help you with complex online applications, document formatting, and
                                digital submissions.
                            </p>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-6 bg-gray-50 dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800">
                                    <div className="text-primary-500 font-black text-2xl mb-1">On-Site</div>
                                    <div className="text-xs text-gray-400 uppercase font-black tracking-widest">Tech Support</div>
                                </div>
                                <div className="p-6 bg-gray-50 dark:bg-navy-900 rounded-2xl border border-gray-100 dark:border-navy-800">
                                    <div className="text-primary-500 font-black text-2xl mb-1">Friendly</div>
                                    <div className="text-xs text-gray-400 uppercase font-black tracking-widest">Staff Assistance</div>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex-1"
                        >
                            <div className="card-premium !p-0 overflow-hidden shadow-2xl -skew-y-2 hover:skew-y-0 transition-transform duration-700">
                                <img
                                    src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=2070"
                                    alt="Staff assisting customer"
                                    className="w-full h-[400px] object-cover"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Quick Links / Navigation Grid */}
            <section id="services" className="py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-500/5 blur-[120px] -z-10" />
                <div className="container mx-auto px-6">
                    <div className="text-center mb-20 space-y-4">
                        <h2 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tight">
                            Smart Services. <span className="text-primary-500">Zero Friction.</span>
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 text-xl font-medium">Pick a category to get started immediately.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <NavCard
                            icon={<FaPlus />}
                            title="Quick Print"
                            desc="Instant B&W or Color uploads"
                            path="/upload"
                            delay={0}
                        />
                        <NavCard
                            icon={<FaShieldAlt />}
                            title="Online Services"
                            desc="Applications & Government Forms"
                            path="/booking"
                            delay={0.1}
                        />
                        <NavCard
                            icon={<FaCloudUploadAlt />}
                            title="Cloud Sync"
                            desc="Drive, Dropbox, Email fetching"
                            path="/upload"
                            delay={0.2}
                        />
                        <NavCard
                            icon={<FaMagic />}
                            title="Priority Lane"
                            desc="VIP slots for urgent tasks"
                            path="/booking"
                            delay={0.3}
                        />
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="container mx-auto px-6">
                <div className="text-center space-y-4 mb-20">
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
                        Got <span className="text-primary-500">Questions?</span>
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-lg">
                        Everything you need to know about our smart xerox platform.
                    </p>
                </div>
                <FAQAccordion />
            </section>

            {/* Testimonials */}
            <section className="container mx-auto px-6 text-center space-y-12">
                <h2 className="text-3xl font-black text-gray-900 dark:text-white">Trusted by 5,000+ Customers</h2>
                <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-8" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/0/01/LinkedIn_Logo.svg" alt="LinkedIn" className="h-8" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-8" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" alt="FB" className="h-8" />
                </div>
            </section>
        </div>
    );
};

const NavCard = ({ icon, title, desc, path, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
    >
        <Link to={path} className="group">
            <div className="card-premium p-8 h-full border-white/5 hover:border-primary-500/30 transition-all duration-500 hover:-translate-y-2">
                <div className="w-14 h-14 bg-primary-500/10 rounded-2xl flex items-center justify-center text-2xl text-primary-500 mb-6 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-500">
                    {icon}
                </div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white mb-2 decoration-primary-500/0 group-hover:decoration-primary-500/100 underline underline-offset-8 transition-all">{title}</h3>
                <p className="text-gray-500 dark:text-gray-400 font-medium text-sm leading-relaxed">{desc}</p>
            </div>
        </Link>
    </motion.div>
);

const TrustPoint = ({ icon, title, desc }) => (
    <div className="bg-white/5 p-6 rounded-2xl border border-white/5 space-y-3">
        <div className="text-2xl text-primary-400">{icon}</div>
        <div className="font-bold text-lg">{title}</div>
        <div className="text-sm text-gray-500">{desc}</div>
    </div>
);

export default Home;
