import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const data = [
    { name: 'Mon', revenue: 420, orders: 12 },
    { name: 'Tue', revenue: 580, orders: 18 },
    { name: 'Wed', revenue: 390, orders: 10 },
    { name: 'Thu', revenue: 710, orders: 24 },
    { name: 'Fri', revenue: 950, orders: 32 },
    { name: 'Sat', revenue: 820, orders: 28 },
    { name: 'Sun', revenue: 450, orders: 15 },
];

const RevenueChart = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Force a resize event after mount to help Recharts recalculate
        const timer = setTimeout(() => {
            window.dispatchEvent(new Event('resize'));
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    if (!mounted) {
        return <div className="h-[300px] w-full bg-gray-50/50 dark:bg-navy-900/50 rounded-2xl animate-pulse" />;
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Area Chart: Revenue */}
            <div className="card-premium p-8 h-[400px]">
                <h3 className="text-xl font-black dark:text-white mb-8 tracking-tight">Revenue Insights</h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#0e91e9" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#0e91e9" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="dark:opacity-10" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 'bold' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 'bold' }} />
                            <Tooltip
                                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.1)', background: '#fff' }}
                                cursor={{ stroke: '#0e91e9', strokeWidth: 2 }}
                            />
                            <Area type="monotone" dataKey="revenue" stroke="#0e91e9" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bar Chart: Orders */}
            <div className="card-premium p-8 h-[400px]">
                <h3 className="text-xl font-black dark:text-white mb-8 tracking-tight">Orders Per Day</h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="dark:opacity-10" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 'bold' }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 'bold' }} />
                            <Tooltip
                                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.1)', background: '#fff' }}
                                cursor={{ fill: 'transparent' }}
                            />
                            <Bar dataKey="orders" fill="#38abf8" radius={[8, 8, 0, 0]} barSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default RevenueChart;
