import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaPrint, FaArrowRight, FaPaperPlane } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-navy-950 border-t border-gray-100 dark:border-navy-900 pt-24 pb-12 relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-500/5 blur-[100px] -mr-48 -mb-48" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    <div className="space-y-8 col-span-1 lg:col-span-1">
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className="bg-primary-500 p-2.5 rounded-xl text-white shadow-lg group-hover:rotate-12 transition-transform duration-300">
                                <FaPrint className="text-xl" />
                            </div>
                            <span className="text-2xl font-black dark:text-white tracking-tighter">
                                SAI <span className="text-primary-500">MANASA</span>
                            </span>
                        </Link>
                        <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                            Revolutionizing local printing and online services with a premium digital experience. Efficiency and quality for everyone.
                        </p>
                        <div className="flex gap-4">
                            <SocialIcon icon={<FaFacebook />} />
                            <SocialIcon icon={<FaTwitter />} />
                            <SocialIcon icon={<FaInstagram />} />
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-[0.2em] mb-8">Platform</h4>
                        <ul className="space-y-4">
                            <FooterLink to="/">Home</FooterLink>
                            <FooterLink to="/services">Services</FooterLink>
                            <FooterLink to="/pricing">Pricing Estimator</FooterLink>
                            <FooterLink to="/upload">Upload documents</FooterLink>
                        </ul>
                    </div>

                    <div className="lg:col-span-1">
                        <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-[0.2em] mb-8">Support</h4>
                        <ul className="space-y-4">
                            <FooterLink to="/booking">Slot Booking</FooterLink>
                            <FooterLink to="/auth">Admin Access</FooterLink>
                            <FooterLink to="#">Privacy Vault</FooterLink>
                            <FooterLink to="#">Terms of Use</FooterLink>
                        </ul>
                    </div>

                    <div className="lg:col-span-1 space-y-8">
                        <div>
                            <h4 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-[0.2em] mb-4">The Print Dispatch</h4>
                            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-6">Receive priority updates and special discount codes.</p>
                            <div className="flex bg-gray-50 dark:bg-navy-900 p-1.5 rounded-2xl border border-gray-100 dark:border-navy-800">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="bg-transparent pl-4 pr-2 flex-grow outline-none text-sm font-bold dark:text-white w-full"
                                />
                                <button
                                    onClick={() => alert("Thank you for subscribing! Check your email for a 10% discount code.")}
                                    className="w-12 h-12 bg-primary-500 text-white rounded-xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform shrink-0"
                                >
                                    <FaPaperPlane />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-gray-100 dark:border-navy-900 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">
                        &copy; 2024 Sai Manasa Internet. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> All Systems Operational
                        </span>
                        <div className="h-4 w-[1px] bg-gray-200 dark:bg-navy-800" />
                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest">
                            Made with ❤️ for efficiency
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const FooterLink = ({ to, children }) => (
    <li>
        <Link to={to} className="text-gray-500 dark:text-gray-400 font-bold text-sm hover:text-primary-500 transition-colors flex items-center gap-2 group">
            <FaArrowRight className="text-[10px] opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
            {children}
        </Link>
    </li>
);

const SocialIcon = ({ icon }) => (
    <a href="#" className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-navy-900 border border-gray-100 dark:border-navy-800 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-primary-500 hover:text-white hover:shadow-lg transition-all">
        {icon}
    </a>
);

export default Footer;
