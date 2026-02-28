import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SubmitPage from './pages/public/SubmitPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLogin from './pages/admin/AdminLogin';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background font-body text-textPrimary flex flex-col">
        {/* Public Header - Only visible on public routes usually, but for mock purposes we'll hide it in admin routes using window.location or similar. Actually let's just use it everywhere for now, or build a wrapper. */}
        <Routes>
          <Route path="/*" element={
            <div className="flex flex-col min-h-screen">
              <main className="flex-1 w-full bg-background">
                <Routes>
                  <Route path="/" element={<Navigate to="/submit" replace />} />
                  <Route path="/submit" element={<SubmitPage />} />
                </Routes>
              </main>
            </div>
          } />

          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin/login" element={
            <div className="min-h-screen flex items-center justify-center bg-background">
              <AdminLogin />
            </div>
          } />
          <Route path="/admin/dashboard/*" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
