import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const response = await axios.post(`${API_URL}/api/admin/login`, {
                email,
                password
            });

            if (response.data.success) {
                localStorage.setItem('adminToken', response.data.token);
                navigate('/admin/dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 mt-12 sm:mt-20">
            <div className="max-w-md mx-auto bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:shadow-xl border border-softBorder p-6 sm:p-10 mb-10">
                <div className="text-center mb-8">
                    <div className="bg-primary/5 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mx-auto mb-5 border border-primary/10 shadow-sm">
                        <img src="/Logo.png" alt="JGM Logo" className="h-12 w-auto object-contain" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-heading font-black text-textPrimary">System Login</h2>
                    <p className="text-gray-500 font-medium text-sm mt-2 tracking-wide uppercase">Authorized Personnel Only</p>
                </div>

                {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm text-center font-bold border border-red-100">{error}</div>}

                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Admin Email</label>
                        <input
                            type="email"
                            className="input-field w-full py-3"
                            placeholder="admin@joshuageneration.org"
                            value={email} onChange={(e) => setEmail(e.target.value)} required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            className="input-field w-full py-3"
                            placeholder="••••••••"
                            value={password} onChange={(e) => setPassword(e.target.value)} required
                        />
                        <div className="mt-4 flex items-center">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <div className="relative flex items-center justify-center w-5 h-5">
                                    <input
                                        type="checkbox"
                                        className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded focus:ring-4 focus:ring-primary/20 checked:bg-primary checked:border-primary transition-all cursor-pointer"
                                        checked={showPassword}
                                        onChange={(e) => setShowPassword(e.target.checked)}
                                    />
                                    <svg className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                </div>
                                <span className="text-sm font-bold text-gray-600 group-hover:text-primary transition-colors select-none">Show Password</span>
                            </label>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-softBorder">
                        <button type="submit" disabled={isLoading} className="w-full btn-primary bg-textPrimary hover:bg-gray-800 py-4 rounded-xl font-bold flex items-center justify-center text-lg shadow-xl shadow-gray-200 hover:shadow-2xl transition-all active:scale-[0.98]">
                            {isLoading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : 'Sign In'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
