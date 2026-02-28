import { NavLink } from 'react-router-dom';
import { LayoutDashboard, MessageCircle, Heart, LogOut } from 'lucide-react';

export default function Sidebar() {
    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        window.location.href = '/admin/login';
    };

    return (
        <div className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-softBorder h-auto md:h-screen flex flex-col shrink-0 flex-none">
            <div className="p-4 md:p-6 border-b border-softBorder flex items-center justify-between md:flex-col md:items-center">
                <div className="flex items-center gap-3 md:flex-col md:items-center md:gap-0 md:mb-4">
                    <img src="/Logo.png" alt="Joshua Generation Ministries" className="h-10 md:h-16 w-auto object-contain md:mb-3" />
                    <span className="text-xs font-bold tracking-widest text-primary uppercase hidden md:block">Admin Panel</span>
                </div>
                {/* Mobile Logout (Icon Only) */}
                <button onClick={handleLogout} className="md:hidden p-2 text-red-500 hover:bg-red-50 rounded-lg">
                    <LogOut size={20} />
                </button>
            </div>

            <nav className="flex-none md:flex-1 p-2 md:p-4 flex flex-row md:flex-col overflow-x-auto custom-scrollbar md:space-y-2 gap-2 md:gap-0">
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
                    <span className="whitespace-nowrap">Prayer Requests</span>
                </NavLink>
            </nav>

            <div className="hidden md:block p-4 border-t border-softBorder">
                <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-red-500 hover:bg-red-50 transition-colors w-full">
                    <LogOut size={20} />
                    <span>Log Out</span>
                </button>
            </div>
        </div>
    );
}
