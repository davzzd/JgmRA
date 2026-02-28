import { useState, useEffect } from 'react';
import { Clock, Video, Mic, ChevronRight } from 'lucide-react';
import AdminModal from './AdminModal';
import axios from 'axios';

export default function SubmissionList({ type }) {
    const [items, setItems] = useState([]);
    const [filter, setFilter] = useState('pending'); // 'pending', 'completed', 'all'
    const [selectedItem, setSelectedItem] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchItems = async () => {
            setIsLoading(true);
            try {
                const token = localStorage.getItem('adminToken');
                const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
                const endpoint = type === 'testimony' ? '/api/admin/testimonies' : '/api/admin/prayer-requests';
                const res = await axios.get(`${API_URL}${endpoint}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (res.data.success) {
                    setItems(res.data.data);
                }
            } catch (error) {
                console.error("Failed to fetch data:", error);
                // Fallback mock data for demo if backend fails or is empty
                setItems([
                    { id: 1, name: 'John Doe', category: 'Healing', status: 'pending', created_at: new Date().toISOString(), type: 'testimony', original_text: "I was healed from a long illness and want to share my story with the church." },
                    { id: 2, name: 'Jane Smith', category: 'Financial', status: 'completed', created_at: new Date(Date.now() - 86400000).toISOString(), type: 'testimony', audio_url: 'yes', pastor_reference_service: 'Sunday Service' },
                    { id: 3, name: 'Anonymous', category: 'Health', status: 'pending', created_at: new Date().toISOString(), type: 'prayer', urgency: 'urgent' },
                ].filter(i => i.type === type));
            } finally {
                setIsLoading(false);
            }
        };

        fetchItems();
    }, [type]);

    const filteredItems = items.filter(item => {
        if (filter === 'all') return true;

        // Simplified mapping: anything not 'completed' or 'archived' can fall under 'pending' in the UI if we want to be simple, 
        // but strictly based on user request: just pending and completed.
        if (filter === 'pending') return ['pending', 'approved', 'ready'].includes(item.status);
        if (filter === 'completed') return ['completed', 'archived'].includes(item.status);

        return item.status === filter;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'approved': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'ready': return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'completed': return 'bg-green-100 text-green-800 border-green-200';
            case 'archived': return 'bg-gray-100 text-gray-800 border-gray-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'Unknown Date';
        const d = new Date(dateString);
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    return (
        <div className="flex flex-col h-full overflow-hidden bg-gray-50/50 rounded-[2rem] border border-softBorder/60 shadow-sm">
            {/* Mobile-Friendly Filter Tabs */}
            <div className="p-4 md:p-6 border-b border-softBorder/50 bg-white rounded-t-[2rem]">
                <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-2 md:pb-0">
                    {['pending', 'completed', 'all'].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-5 py-2.5 rounded-xl font-bold text-sm capitalize whitespace-nowrap transition-all ${filter === status
                                ? 'bg-textPrimary text-white shadow-md'
                                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Scrollable List */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 custom-scrollbar">
                {isLoading ? (
                    <div className="text-center py-10 text-gray-400 font-bold animate-pulse">Loading {type}s...</div>
                ) : filteredItems.length === 0 ? (
                    <div className="text-center py-12 text-gray-500 bg-white rounded-2xl border border-dashed border-gray-300">
                        <p className="text-lg font-bold mb-1">No {filter} {type}s found.</p>
                        <p className="text-sm">When new requests arrive, they will appear here.</p>
                    </div>
                ) : (
                    filteredItems.map(item => (
                        <div
                            key={item.id}
                            className="bg-white p-4 md:p-5 rounded-2xl border border-softBorder shadow-sm cursor-pointer hover:shadow-md hover:border-primary/40 transition-all flex flex-col md:flex-row md:items-center gap-4 group"
                            onClick={() => setSelectedItem(item)}
                        >
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1 cursor-pointer">
                                    <h4 className="font-bold text-textPrimary text-lg truncate">{item.is_anonymous ? 'Anonymous' : item.name}</h4>
                                    {item.urgency === 'urgent' && (
                                        <span className="text-[10px] uppercase font-black text-red-600 bg-red-100 px-2 py-0.5 rounded-full border border-red-200">Urgent</span>
                                    )}
                                </div>
                                <div className="text-sm text-gray-500 flex items-center gap-2 mb-2 flex-wrap">
                                    <span className="font-medium text-gray-700">{item.category}</span>
                                    <span className="text-gray-300">•</span>
                                    <span className="flex items-center gap-1"><Clock size={14} className="text-gray-400" /> {formatDate(item.created_at)}</span>

                                    {(item.audio_url || item.hasAudio) && (
                                        <>
                                            <span className="text-gray-300">•</span>
                                            <span className="flex items-center gap-1 text-primary bg-primary/10 px-2 py-0.5 rounded text-xs font-bold font-heading"><Mic size={12} /> Audio</span>
                                        </>
                                    )}
                                </div>

                                {/* Short Overview Snippet */}
                                <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                                    {item.original_text || "No written text provided. See details for audio / transcription."}
                                </p>
                            </div>

                            <div className="flex items-center justify-between md:flex-col md:items-end md:justify-center gap-3 mt-2 md:mt-0 pl-0 md:pl-4 md:border-l border-gray-100">
                                <span className={`text-[11px] px-3 py-1 rounded-full uppercase font-black border tracking-wider flex-shrink-0 ${getStatusColor(item.status)}`}>
                                    {item.status}
                                </span>

                                <div className="text-primary font-bold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                    View full <ChevronRight size={16} />
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {selectedItem && (
                <AdminModal item={selectedItem} onClose={() => {
                    setSelectedItem(null);
                    // In a real app, we might want to refresh the list here if a status was changed
                }} />
            )}
        </div>
    );
}
