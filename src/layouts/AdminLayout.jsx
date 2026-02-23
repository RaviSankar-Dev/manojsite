import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FaTachometerAlt, FaBox, FaUsers, FaCog, FaChartLine, FaBars, FaTimes, FaSignOutAlt, FaPrint, FaUserCircle } from 'react-icons/fa';
import ThemeToggle from '../components/ThemeToggle';
import { cn } from '../utils/cn';

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const navigate = useNavigate();

    const menuItems = [
        { name: 'Dashboard', path: '/admin', icon: <FaTachometerAlt /> },
        { name: 'Orders', path: '/admin/orders', icon: <FaBox /> },
        { name: 'Customers', path: '/admin/customers', icon: <FaUsers /> },
        { name: 'Analytics', path: '/admin/analytics', icon: <FaChartLine /> },
        { name: 'Settings', path: '/admin/settings', icon: <FaCog /> },
    ];

    const handleLogout = () => {
        if (window.confirm("Are you sure you want to log out?")) {
            navigate('/');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-navy-950 flex transition-colors duration-300">
            {/* Sidebar */}
            <aside className={cn(
                "bg-white dark:bg-navy-900 border-r border-gray-200 dark:border-navy-800 transition-all duration-300 fixed h-full z-10",
                sidebarOpen ? "w-72" : "w-20"
            )}>
                <div className="p-6 h-full flex flex-col">
                    <div className="flex items-center gap-3 mb-10">
                        <div className="bg-primary-500 p-2.5 rounded-xl text-white shadow-lg shrink-0">
                            <FaPrint className="text-xl" />
                        </div>
                        {sidebarOpen && (
                            <span className="text-xl font-black dark:text-white tracking-tighter">
                                SAI <span className="text-primary-500">ADMIN</span>
                            </span>
                        )}
                    </div>

                    <nav className="flex-grow space-y-2">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) => cn(
                                    "flex items-center gap-4 px-4 py-3.5 rounded-xl font-bold transition-all duration-300 group",
                                    isActive
                                        ? "bg-primary-500 text-white shadow-premium"
                                        : "text-gray-500 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-navy-800 hover:text-primary-600"
                                )}
                            >
                                <span className="text-xl">{item.icon}</span>
                                {sidebarOpen && <span>{item.name}</span>}
                                {!sidebarOpen && (
                                    <div className="absolute left-full ml-6 px-3 py-1 bg-navy-900 text-white text-xs font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                                        {item.name}
                                    </div>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="pt-6 border-t border-gray-100 dark:border-navy-800 space-y-4">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-gray-400 hover:text-primary-500 transition-colors font-bold"
                        >
                            {sidebarOpen ? <FaBars /> : <FaBars className="mx-auto" />}
                            {sidebarOpen && <span>Collapse Sidebar</span>}
                        </button>
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors font-bold"
                        >
                            <FaSignOutAlt />
                            {sidebarOpen && <span>Logout</span>}
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className={cn(
                "flex-grow transition-all duration-300",
                sidebarOpen ? "ml-72" : "ml-20"
            )}>
                {/* Header */}
                <header className="h-20 bg-white/80 dark:bg-navy-900/80 backdrop-blur-md sticky top-0 border-b border-gray-100 dark:border-navy-800 px-10 flex items-center justify-between z-10">
                    <div className="flex items-center gap-4">
                        <div className="h-1 w-8 bg-primary-500 rounded-full" />
                        <h2 className="font-black dark:text-white uppercase tracking-[0.2em] text-xs">System Status: Optimal</h2>
                    </div>
                    <div className="flex items-center gap-6">
                        <ThemeToggle />
                        <div className="h-8 w-[1px] bg-gray-200 dark:bg-navy-800" />
                        <div
                            onClick={() => alert("Settings & Profile Management")}
                            className="flex items-center gap-3 cursor-pointer group"
                        >
                            <div className="text-right">
                                <div className="text-sm font-black text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors">Super Admin</div>
                                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Main Branch</div>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-110 transition-transform">
                                A
                            </div>
                        </div>
                    </div>
                </header>

                <main className="p-10">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
