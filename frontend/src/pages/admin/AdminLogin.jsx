import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (email === 'admin@jgm.org' && password === 'admin123') {
            localStorage.setItem('adminToken', 'mock_token');
            navigate('/admin/dashboard');
        } else {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20 card-container p-8">
            <div className="text-center mb-6">
                <img src="/Logo.png" alt="JGM Logo" className="h-20 w-auto object-contain mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-textPrimary">System Login</h2>
                <p className="text-gray-500 text-sm mt-1">Authorized Personnel Only</p>
            </div>

            {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm text-center">{error}</div>}

            <form onSubmit={handleLogin} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input
                        type="email"
                        className="input-field"
                        value={email} onChange={(e) => setEmail(e.target.value)} required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Password</label>
                    <input
                        type="password"
                        className="input-field"
                        value={password} onChange={(e) => setPassword(e.target.value)} required
                    />
                </div>

                <button type="submit" className="w-full btn-primary bg-textPrimary hover:bg-gray-800">
                    Sign In
                </button>
            </form>
        </div>
    );
}
