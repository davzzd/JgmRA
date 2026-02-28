import { useState, useEffect } from 'react';
import { Clock, CheckCircle, Video, Mic } from 'lucide-react';
import AdminModal from './AdminModal';

const mockData = [
    { id: 1, name: 'John Doe', category: 'Healing', status: 'pending', date: '2026-02-27', type: 'testimony', originalText: "I was healed from a long illness..." },
    { id: 2, name: 'Jane Smith', category: 'Financial', status: 'approved', date: '2026-02-25', type: 'testimony', hasAudio: true, pastorReference: 'Oct 12 Sunday Service' },
    { id: 3, name: 'Anonymous', category: 'Health', status: 'ready', date: '2026-02-26', type: 'prayer', urgency: 'urgent' },
];

export default function KanbanBoard({ type }) {
    const [items, setItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);

    useEffect(() => {
        // In real app, fetch from /api/admin/testimonies or /api/admin/prayer-requests
        setItems(mockData.filter(item => item.type === type));
    }, [type]);

    const columns = ['pending', 'approved', 'ready', 'completed', 'archived'];

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'approved': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'ready': return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'completed': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <div className="flex gap-6 overflow-x-auto pb-6 h-full custom-scrollbar">
            {columns.map(col => (
                <div key={col} className="flex-1 min-w-[320px] bg-gray-50/60 rounded-[24px] border border-softBorder/60 p-5 flex flex-col transition-all hover:bg-gray-50/80">
                    <div className="flex justify-between items-center mb-5 px-2 pb-2 border-b border-softBorder/40">
                        <h3 className="font-heading font-bold capitalize text-textPrimary">{col}</h3>
                        <span className="bg-white text-gray-500 text-xs px-2 py-1 rounded-full border border-softBorder">
                            {items.filter(i => i.status === col).length}
                        </span>
                    </div>

                    <div className="flex-1 space-y-4 overflow-y-auto px-1 custom-scrollbar">
                        {items.filter(i => i.status === col).map(item => (
                            <div
                                key={item.id}
                                className="bg-white p-5 rounded-2xl border border-softBorder shadow-sm cursor-pointer hover:shadow-lg hover:-translate-y-1 hover:border-primary/30 transition-all duration-300"
                                onClick={() => setSelectedItem(item)}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-textPrimary">{item.name}</h4>
                                    {item.urgency === 'urgent' && (
                                        <span className="text-[10px] uppercase font-bold text-urgent bg-red-50 px-2 py-1 rounded">Urgent</span>
                                    )}
                                </div>

                                <div className="flex flex-wrap items-center gap-2 mb-3">
                                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{item.category}</span>
                                    {item.hasAudio && <Mic size={14} className="text-primary" />}
                                    {item.pastorReference && (
                                        <span className="text-[10px] text-accent font-bold bg-yellow-50 px-2 py-1 rounded border border-yellow-200 whitespace-nowrap">
                                            Pastor Verified
                                        </span>
                                    )}
                                </div>

                                <div className="flex justify-between items-center border-t border-softBorder pt-3 mt-3">
                                    <div className="flex items-center gap-1 text-xs text-gray-400">
                                        <Clock size={12} />
                                        {item.date}
                                    </div>
                                    <span className={`text-[10px] px-2 py-1 rounded-full uppercase font-bold border ${getStatusColor(item.status)}`}>
                                        {item.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            {selectedItem && (
                <AdminModal item={selectedItem} onClose={() => setSelectedItem(null)} />
            )}
        </div>
    );
}
