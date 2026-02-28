import { X, Mic, CheckCircle, Calendar, MessageSquare, Play } from 'lucide-react';

export default function AdminModal({ item, onClose }) {
    if (!item) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl flex flex-col">
                <div className="flex justify-between items-center p-6 border-b border-softBorder">
                    <div>
                        <h2 className="text-2xl font-heading font-bold text-textPrimary">{item.name}</h2>
                        <div className="flex gap-2 mt-2">
                            <span className="text-sm bg-gray-100 px-2 py-1 rounded">{item.category}</span>
                            <span className="text-sm border border-gray-200 px-2 py-1 rounded capitalize">{item.status}</span>
                            {item.urgency === 'urgent' && <span className="text-sm bg-red-50 text-urgent px-2 py-1 rounded font-bold uppercase">Urgent</span>}
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X size={24} className="text-gray-500" />
                    </button>
                </div>

                <div className="p-6 space-y-6 flex-1">
                    {item.type === 'testimony' && item.pastorReference && (
                        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl flex gap-3 items-start">
                            <CheckCircle className="text-accent mt-0.5" size={20} />
                            <div>
                                <h4 className="font-bold text-sm text-yellow-800">Pastor Declaration Reference</h4>
                                <p className="text-sm text-yellow-700">{item.pastorReference}</p>
                            </div>
                        </div>
                    )}

                    {item.hasAudio && (
                        <div className="bg-gray-50 border border-softBorder p-4 rounded-xl">
                            <h4 className="font-bold text-sm text-textPrimary mb-3 flex items-center gap-2">
                                <Mic size={16} className="text-primary" /> Audio Recording
                            </h4>
                            <div className="flex items-center gap-3">
                                <button className="bg-primary hover:opacity-90 text-white p-3 rounded-full transition-colors flex items-center justify-center border-none outline-none">
                                    <Play size={20} className="ml-1" />
                                </button>
                                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div className="w-1/3 h-full bg-primary rounded-full"></div>
                                </div>
                                <span className="text-sm text-gray-500">1:24</span>
                            </div>
                        </div>
                    )}

                    <div>
                        <h4 className="font-bold text-sm text-textPrimary mb-2 flex items-center gap-2">
                            <MessageSquare size={16} /> Translation & Transcript (Malayalam to English)
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs text-gray-500 block mb-1">Malayalam Original</label>
                                <textarea className="w-full text-sm p-3 rounded-xl border border-softBorder outline-none bg-gray-50" rows={4} readOnly value={item.transcriptMl || "ദൈവം എന്നെ സുഖപ്പെടുത്തി. കുറെ നാളായി ഞാൻ പ്രാർത്ഥിക്കുകയായിരുന്നു."}></textarea>
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 block mb-1">English Translation (Editable)</label>
                                <textarea className="w-full text-sm p-3 rounded-xl border border-softBorder outline-none focus:ring-2 focus:ring-primary focus:bg-white" rows={4} defaultValue={item.transcriptEn || "God healed me. I have been praying for a long time."}></textarea>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm text-textPrimary mb-2">Original Text Form Submission</h4>
                        <p className="text-sm p-4 bg-gray-50 rounded-xl border border-softBorder whitespace-pre-wrap">
                            {item.originalText || "No text provided, only audio."}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-softBorder pt-6">
                        <div>
                            <label className="text-sm font-bold text-textPrimary flex items-center gap-2 mb-2">
                                <Calendar size={16} /> Set Spoken Date
                            </label>
                            <input type="date" className="w-full p-3 rounded-xl border border-softBorder outline-none focus:ring-2 focus:ring-primary" />
                        </div>
                        <div>
                            <label className="text-sm font-bold text-textPrimary block mb-2">Internal Notes</label>
                            <input type="text" placeholder="e.g. Needs pastor review" className="w-full p-3 rounded-xl border border-softBorder outline-none focus:ring-2 focus:ring-primary" />
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-softBorder bg-gray-50 flex items-center justify-between rounded-b-2xl">
                    <div className="flex gap-2">
                        <select className="p-3 rounded-xl border border-gray-300 font-medium outline-none bg-white" defaultValue={item.status}>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="ready">Ready for Sunday</option>
                            <option value="completed">Completed (Spoken)</option>
                            <option value="archived">Archived</option>
                        </select>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={onClose} className="px-6 py-3 rounded-xl text-gray-600 font-medium hover:bg-gray-200 transition-colors">Cancel</button>
                        <button className="btn-primary">Save Changes</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
