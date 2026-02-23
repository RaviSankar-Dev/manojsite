import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { FaUser, FaLock, FaEnvelope, FaFingerprint, FaCheckCircle, FaPrint } from 'react-icons/fa';
import Button from '../components/Button';
import Input from '../components/Input';
import { Link, useNavigate } from 'react-router-dom';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const { register, handleSubmit, formState: { errors } } = useForm();

    const navigate = useNavigate();

    const onSubmit = (data) => {
        console.log("Auth Data:", data);
        alert(`${isLogin ? 'Login' : 'Registration'} Successful! Redirecting to dashboard...`);
        navigate('/admin');
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 lg:p-12">
            <div className="w-full max-w-6xl flex flex-col lg:flex-row card-premium !p-0 overflow-hidden shadow-2xl relative">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 blur-[100px] -mr-32 -mt-32" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-500/10 blur-[100px] -ml-32 -mb-32" />

                {/* Info Side */}
                <div className="lg:w-1/2 bg-gradient-to-br from-navy-800 to-navy-950 p-12 lg:p-20 text-white flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&q=80&w=2070')] opacity-10 bg-cover bg-center mix-blend-overlay" />
                    <div className="absolute inset-0 bg-gradient-to-br from-navy-900/90 to-navy-950/95" />
                    <div className="relative z-10 space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-primary-500 rounded-2xl flex items-center justify-center text-2xl shadow-lg">
                                <FaPrint />
                            </div>
                            <span className="text-2xl font-black tracking-tighter uppercase italic">SM PLATFORM</span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-black leading-[1.1] tracking-tight">
                            The Future of <span className="text-primary-400">Digital Fabrication</span> is Here.
                        </h2>
                        <ul className="space-y-6">
                            <AuthBenefit text="Instant Cloud Sync" />
                            <AuthBenefit text="Encrypted File Vault" />
                            <AuthBenefit text="Priority Lane Access" />
                        </ul>
                    </div>
                    <div className="relative z-10 pt-12 space-y-4">
                        <div className="flex -space-x-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-navy-800 bg-gray-300 ring-2 ring-primary-500/20" />
                            ))}
                        </div>
                        <p className="text-sm font-bold text-gray-400">Join 5,000+ power users today.</p>
                    </div>
                </div>

                {/* Form Side */}
                <div className="lg:w-1/2 p-12 lg:p-20 bg-white dark:bg-navy-900 flex flex-col justify-center relative">
                    <div className="max-w-md mx-auto w-full space-y-8 relative z-10">
                        <div className="space-y-2">
                            <h3 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
                                {isLogin ? 'Welcome Back' : 'Create Account'}
                            </h3>
                            <p className="text-gray-500 font-medium">
                                {isLogin ? 'Access your dashboard and active print orders.' : 'Start your priority printing journey today.'}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <AnimatePresence mode="wait">
                                {!isLogin && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                    >
                                        <Input
                                            label="Full Name"
                                            placeholder="John Doe"
                                            icon={<FaUser className="text-primary-400" />}
                                            {...register("name", { required: "Name is required" })}
                                            error={errors.name?.message}
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <Input
                                label="Work Email"
                                type="email"
                                placeholder="name@company.com"
                                icon={<FaEnvelope className="text-primary-400" />}
                                {...register("email", { required: "Email is required" })}
                                error={errors.email?.message}
                            />

                            <Input
                                label="Secure Password"
                                type="password"
                                placeholder="••••••••"
                                icon={<FaLock className="text-primary-400" />}
                                {...register("password", { required: "Password is required" })}
                                error={errors.password?.message}
                            />

                            <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 cursor-pointer group">
                                    <input type="checkbox" className="w-4 h-4 rounded-md border-gray-300 text-primary-500 focus:ring-primary-500" />
                                    <span className="text-xs font-bold text-gray-400 group-hover:text-gray-600 transition-colors uppercase tracking-widest">Remember Me</span>
                                </label>
                                <span className="text-xs font-bold text-primary-500 uppercase tracking-widest hover:underline cursor-pointer">Forgot?</span>
                            </div>

                            <button className="w-full btn-premium bg-primary-500 text-white py-4 shadow-xl">
                                {isLogin ? 'Sign In to Hub' : 'Initialize Account'} <FaFingerprint className="text-xl" />
                            </button>
                        </form>

                        <div className="pt-8 border-t border-gray-100 dark:border-navy-800 text-center">
                            <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">
                                {isLogin ? "Don't have an account?" : "Already a member?"}{' '}
                                <button
                                    onClick={() => setIsLogin(!isLogin)}
                                    className="text-primary-500 hover:underline"
                                >
                                    {isLogin ? 'Sign Up' : 'Sign In'}
                                </button>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AuthBenefit = ({ text }) => (
    <li className="flex items-center gap-4 text-primary-100 font-bold uppercase tracking-[0.2em] text-[10px]">
        <div className="w-6 h-6 rounded-lg bg-primary-500/20 text-primary-400 flex items-center justify-center border border-primary-500/30">
            <FaCheckCircle />
        </div>
        {text}
    </li>
);

export default Auth;
