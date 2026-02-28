import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from '../../components/admin/Sidebar';
import SubmissionList from '../../components/admin/SubmissionList';

export default function AdminDashboard() {
    return (
        <div className="flex flex-col md:flex-row h-screen overflow-hidden bg-background">
            <Sidebar />
            <main className="flex-1 flex flex-col h-full overflow-hidden min-w-0">
                <header className="bg-white px-4 md:px-8 py-4 md:py-6 border-b border-softBorder shadow-sm z-10 hidden sm:block">
                    <h1 className="text-2xl font-heading font-bold text-textPrimary">Management Overview</h1>
                    <p className="text-sm text-gray-500">Track and manage submissions</p>
                </header>

                <div className="flex-1 p-4 md:p-8 overflow-hidden h-full">
                    <Routes>
                        <Route path="/" element={<Navigate to="testimonies" replace />} />
                        <Route path="testimonies" element={<SubmissionList type="testimony" />} />
                        <Route path="prayer-requests" element={<SubmissionList type="prayer" />} />
                    </Routes>
                </div>
            </main>
        </div>
    );
}
