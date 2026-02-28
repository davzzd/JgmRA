import { NavLink } from 'react-router-dom';
import { LayoutDashboard, MessageCircle, Heart, LogOut } from 'lucide-react';

export default function Sidebar() {
    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        window.location.href = '/admin/login';
    };

    return (
        <div className="w-64 bg-white border-r border-softBorder h-screen flex flex-col">
            <div className="p-6 border-b border-softBorder">
                <div className="flex flex-col items-center mb-4">
                    <img src="/Logo.png" alt="Joshua Generation Ministries" className="h-16 w-auto object-contain mb-3" />
                    <span className="text-xs font-bold tracking-widest text-primary uppercase">Admin Panel</span>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                <NavLink
                    to="/admin/dashboard"
                    end
                    className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'text-textPrimary hover:bg-gray-50'}`}
                >
                    <LayoutDashboard size={20} />
                    <span>Overview</span>
                </NavLink>

                <NavLink
                    to="/admin/dashboard/testimonies"
                    className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'text-textPrimary hover:bg-gray-50'}`}
                >
                    <MessageCircle size={20} />
                    <span>Testimonies</span>
                </NavLink>

                <NavLink
                    to="/admin/dashboard/prayer-requests"
                    className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${isActive ? 'bg-primary/10 text-primary' : 'text-textPrimary hover:bg-gray-50'}`}
                >
                    <Heart size={20} />
                    <span>Prayer Requests</span>
                </NavLink>
            </nav>

            <div className="p-4 border-t border-softBorder">
                <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-red-500 hover:bg-red-50 transition-colors w-full">
                    <LogOut size={20} />
                    <span>Log Out</span>
                </button>
            </div>
        </div>
    );
}
