import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, CheckSquare, LogOut, User } from 'lucide-react';
import clsx from 'clsx';

const Layout = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/tasks', label: 'My Tasks', icon: CheckSquare },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:block">
                <div className="h-16 flex items-center px-6 border-b border-gray-200">
                    <span className="text-xl font-bold text-indigo-600">TaskMaster</span>
                </div>
                <nav className="p-4 space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={clsx(
                                    'flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors',
                                    location.pathname === item.path
                                        ? 'bg-indigo-50 text-indigo-700'
                                        : 'text-gray-700 hover:bg-gray-100'
                                )}
                            >
                                <Icon className="w-5 h-5 mr-3" />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
                <div className="absolute bottom-0 w-64 p-4 border-t border-gray-200">
                    <div className="flex items-center mb-4 px-4">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold mr-3">
                            <User size={16} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-900">{user?.username}</p>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        className="w-full flex items-center px-4 py-2 text-sm font-medium text-red-600 rounded-md hover:bg-red-50 transition-colors"
                    >
                        <LogOut className="w-5 h-5 mr-3" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Mobile Header (visible on small screens) */}
            <div className="md:hidden fixed top-0 w-full bg-white border-b border-gray-200 z-10">
                <div className="flex items-center justify-between p-4">
                    <span className="text-xl font-bold text-indigo-600">TaskMaster</span>
                    <button onClick={logout} className="text-gray-500 hover:text-gray-700">
                        <LogOut size={20} />
                    </button>
                </div>
                {/* Mobile Nav */}
                <div className="flex justify-around p-2 bg-gray-50 border-t border-gray-200">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={clsx("p-2 rounded-md", location.pathname === item.path ? "text-indigo-600 bg-indigo-50" : "text-gray-500")}
                        >
                            <item.icon size={24} />
                        </Link>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 p-8 pt-24 md:pt-8 bg-gray-50 overflow-auto h-screen">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
