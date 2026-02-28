import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from '../../components/admin/Sidebar';
import KanbanBoard from '../../components/admin/KanbanBoard';

export default function AdminDashboard() {
    return (
        <div className="flex h-screen overflow-hidden bg-background">
            <Sidebar />
            <main className="flex-1 flex flex-col h-full overflow-hidden">
                <header className="bg-white px-8 py-6 border-b border-softBorder shadow-sm z-10">
                    <h1 className="text-2xl font-heading font-bold text-textPrimary">Management Overview</h1>
                    <p className="text-sm text-gray-500">Track and manage submissions</p>
                </header>

                <div className="flex-1 p-8 overflow-hidden h-full">
                    <Routes>
                        <Route path="/" element={<Navigate to="testimonies" replace />} />
                        <Route path="testimonies" element={<KanbanBoard type="testimony" />} />
                        <Route path="prayer-requests" element={<KanbanBoard type="prayer" />} />
                    </Routes>
                </div>
            </main>
        </div>
    );
}
