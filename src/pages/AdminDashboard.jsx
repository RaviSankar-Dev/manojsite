import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, animate } from 'framer-motion';
import { FaBox, FaUsers, FaArrowUp, FaArrowDown, FaSearch, FaFilter, FaDownload } from 'react-icons/fa';
import { mockOrders } from '../data/mockData';
import RevenueChart from '../components/RevenueChart';

const AdminDashboard = () => {
    const location = useLocation();
    const getPageTitle = () => {
        const path = location.pathname;
        if (path.includes('orders')) return 'Order Management';
        if (path.includes('customers')) return 'Customer Database';
        if (path.includes('analytics')) return 'Revenue Analytics';
        if (path.includes('settings')) return 'System Settings';
        return 'Overview Dashboard';
    };

    return (
        <div className="space-y-10">
            {/* Top Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">{getPageTitle()}</h1>
                    <p className="text-gray-500 font-medium">Welcome back, Admin. Monitoring shop activity in real-time.</p>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => alert("Generating CSV Export...")}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-navy-800 font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-navy-800 transition-colors"
                    >
                        <FaDownload /> Export Report
                    </button>
                    <button
                        onClick={() => alert("Opening New Action Modal...")}
                        className="bg-primary-500 text-white px-6 py-2.5 rounded-xl font-bold shadow-premium hover:bg-primary-600 transition-all"
                    >
                        + New Action
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <AdminStat icon={<FaBox />} label="Total Orders" value="1284" trend="+12.5%" color="bg-blue-500" up />
                <AdminStat icon={<FaUsers />} label="New Customers" value="842" trend="+8.2%" color="bg-emerald-500" up />
                <AdminStat icon={<FaBox />} label="Revenue" value="₹48.2k" trend="-2.4%" color="bg-amber-500" />
                <AdminStat icon={<FaUsers />} label="Pending" value="12" trend="Normal" color="bg-rose-500" up />
            </div>

            {/* Charts Section */}
            <RevenueChart />

            {/* Orders Table Section */}
            <div className="card-premium !p-0 overflow-hidden">
                <div className="p-8 border-b border-gray-100 dark:border-navy-800 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gray-50/50 dark:bg-navy-900/50">
                    <h3 className="text-xl font-black dark:text-white tracking-tight">Recent Activity</h3>
                    <div className="flex items-center gap-3">
                        <div className="relative group">
                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search orders..."
                                className="pl-12 pr-6 py-2.5 rounded-xl bg-white dark:bg-navy-950 border border-gray-200 dark:border-navy-800 outline-none focus:ring-2 focus:ring-primary-500 transition-all text-sm font-medium dark:text-gray-300"
                            />
                        </div>
                        <button className="p-3 rounded-xl border border-gray-200 dark:border-navy-800 text-gray-400 hover:text-primary-500 transition-colors">
                            <FaFilter />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-navy-900 border-b border-gray-100 dark:border-navy-800">
                                <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Order ID</th>
                                <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Customer</th>
                                <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Service</th>
                                <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Amount</th>
                                <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
                                <th className="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-navy-800">
                            {mockOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-primary-50 dark:hover:bg-navy-800/50 transition-colors">
                                    <td className="px-8 py-5 font-bold text-gray-900 dark:text-white">{order.id}</td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-navy-950 flex items-center justify-center text-primary-500 font-bold text-xs">
                                                {order.customer.charAt(0)}
                                            </div>
                                            <span className="font-bold text-gray-700 dark:text-gray-300">{order.customer}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-gray-500 dark:text-gray-400 font-medium">{order.service}</td>
                                    <td className="px-8 py-5 font-black text-gray-900 dark:text-white">{order.amount}</td>
                                    <td className="px-8 py-5">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${order.status === 'Completed' ? 'bg-emerald-100 text-emerald-600' :
                                            order.status === 'Processing' ? 'bg-primary-100 text-primary-600' :
                                                'bg-amber-100 text-amber-600'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5">
                                        <button
                                            onClick={() => alert(`Managing Order ${order.id}`)}
                                            className="text-primary-500 font-black text-sm hover:underline"
                                        >
                                            Manage
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const AdminStat = ({ icon, label, value, trend, color, up }) => {
    const [displayValue, setDisplayValue] = useState(0);

    // Extract numeric part of value for animation
    const numericPart = parseFloat(value.replace(/[^0-9.]/g, '')) || 0;
    const prefix = value.match(/^[^0-9.]*/) || '';
    const suffix = value.match(/[a-zA-Z%]*$/) || '';

    useEffect(() => {
        const controls = animate(0, numericPart, {
            duration: 2,
            ease: "easeOut",
            onUpdate: (val) => setDisplayValue(val)
        });
        return () => controls.stop();
    }, [numericPart]);

    return (
        <div className="card-premium relative overflow-hidden group">
            <div className={`absolute -right-4 -top-4 w-24 h-24 ${color} opacity-5 rounded-full group-hover:scale-150 transition-transform duration-500`} />
            <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-2xl ${color} text-white flex items-center justify-center text-xl shadow-lg`}>
                    {icon}
                </div>
                <div>
                    <div className="text-xs font-black text-gray-400 uppercase tracking-widest">{label}</div>
                    <div className="text-2xl font-black text-gray-900 dark:text-white">
                        {prefix}{numericPart % 1 === 0 ? Math.floor(displayValue).toLocaleString() : displayValue.toFixed(1)}{suffix}
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <div className={up ? 'text-emerald-500' : 'text-rose-500'}>
                    {up ? <FaArrowUp className="text-xs inline" /> : <FaArrowDown className="text-xs inline" />}
                    <span className="text-sm font-black ml-1">{trend}</span>
                </div>
                <span className="text-xs font-medium text-gray-400 tracking-tight">than last month</span>
            </div>
        </div>
    );
};

export default AdminDashboard;
