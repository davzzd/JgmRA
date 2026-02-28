import { X, Mic, CheckCircle, Calendar, MessageSquare, Play, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export default function AdminModal({ item, onClose }) {
    const [showTranscript, setShowTranscript] = useState(false);

    if (!item) return null;

    // Guard against mock dummy data ('yes' instead of a valid path)
    const isValidAudio = item.audio_url && item.audio_url.length > 5 && item.audio_url !== 'yes';
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const audioSrc = isValidAudio ? (item.audio_url.startsWith('http') ? item.audio_url : `${API_URL}${item.audio_url}`) : null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl flex flex-col">
                <div className="flex justify-between items-start sm:items-center p-4 sm:p-6 border-b border-softBorder gap-4">
                    <div className="flex-1 min-w-0">
                        <h2 className="text-xl sm:text-2xl font-heading font-bold text-textPrimary truncate">{item.is_anonymous ? 'Anonymous' : item.name}</h2>
                        <div className="flex flex-wrap gap-2 mt-2">
                            <span className="text-xs sm:text-sm bg-gray-100 px-2 py-1 rounded">{item.category}</span>
                            <span className="text-xs sm:text-sm border border-gray-200 px-2 py-1 rounded capitalize">{item.status}</span>
                            {item.urgency === 'urgent' && <span className="text-xs sm:text-sm bg-red-50 text-urgent px-2 py-1 rounded font-bold uppercase">Urgent</span>}
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors shrink-0">
                        <X size={24} className="text-gray-500" />
                    </button>
                </div>

                <div className="p-4 sm:p-6 space-y-6 flex-1">
                    {item.type === 'testimony' && item.pastor_reference_service && (
                        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl flex gap-3 items-start">
                            <CheckCircle className="text-accent mt-0.5 shrink-0" size={20} />
                            <div>
                                <h4 className="font-bold text-sm text-yellow-800">Pastor Declaration Reference</h4>
                                <p className="text-sm text-yellow-700">{item.pastor_reference_service}</p>
                            </div>
                        </div>
                    )}

                    {(item.audio_url || item.hasAudio) && (
                        <div className="bg-gray-50 border border-softBorder p-4 rounded-xl">
                            <h4 className="font-bold text-sm text-textPrimary mb-3 flex items-center gap-2">
                                <Mic size={16} className="text-primary" /> Audio Recording
                            </h4>
                            {audioSrc ? (
                                <audio controls src={audioSrc} className="w-full h-10 outline-none" />
                            ) : (
                                <div className="text-sm text-gray-500 italic p-3 bg-white border border-gray-200 rounded-lg">
                                    This is legacy/dummy data without a valid audio file. Please record a fresh submission.
                                </div>
                            )}
                        </div>
                    )}

                    <div className="border border-softBorder rounded-xl overflow-hidden bg-white shadow-sm">
                        <button
                            onClick={() => setShowTranscript(!showTranscript)}
                            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer group outline-none focus:ring-2 focus:ring-inset focus:ring-primary/20"
                        >
                            <h4 className="font-bold text-sm text-textPrimary flex items-center gap-2">
                                <MessageSquare size={16} className="text-primary group-hover:scale-110 transition-transform" />
                                View Transcript & Translation
                            </h4>
                            {showTranscript ? <ChevronUp size={20} className="text-gray-400 group-hover:text-primary" /> : <ChevronDown size={20} className="text-gray-400 group-hover:text-primary" />}
                        </button>

                        {showTranscript && (
                            <div className="p-4 border-t border-softBorder bg-gray-50/50 animate-in slide-in-from-top-2 duration-200">
                                {(!item.transcript_ml && !item.transcript_en) ? (
                                    <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-xl text-sm text-blue-800">
                                        <p className="font-bold mb-1">Awaiting Gemini AI Processing</p>
                                        <p>The Gemini API has not processed this submission yet. This will be integrated and run automatically in Phase 3.</p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1.5">Malayalam Original</label>
                                            <textarea className="w-full text-sm p-3 rounded-xl border border-softBorder outline-none bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all shadow-sm" rows={4} readOnly value={item.transcript_ml || ""}></textarea>
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1.5">English Translation</label>
                                            <textarea className="w-full text-sm p-3 rounded-xl border border-softBorder outline-none focus:bg-white focus:ring-2 focus:ring-primary transition-all shadow-sm" rows={4} defaultValue={item.transcript_en || ""}></textarea>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div>
                        <h4 className="font-bold text-sm text-textPrimary mb-2">Original Text Form Submission</h4>
                        <p className="text-sm p-4 bg-gray-50 rounded-xl border border-softBorder whitespace-pre-wrap">
                            {item.original_text || "No text provided, only audio."}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-softBorder pt-6">
                        <div>
                            <label className="text-sm font-bold text-textPrimary flex items-center gap-2 mb-2">
                                <Calendar size={16} /> Set Spoken Date
                            </label>
                            <input type="date" className="w-full p-3 rounded-xl border border-softBorder outline-none focus:ring-2 focus:ring-primary" defaultValue={item.spoken_date ? new Date(item.spoken_date).toISOString().split('T')[0] : ''} />
                        </div>
                        <div>
                            <label className="text-sm font-bold text-textPrimary block mb-2">Internal Notes</label>
                            <input type="text" placeholder="e.g. Needs pastor review" className="w-full p-3 rounded-xl border border-softBorder outline-none focus:ring-2 focus:ring-primary" />
                        </div>
                    </div>
                </div>

                <div className="p-4 sm:p-6 border-t border-softBorder bg-gray-50 flex flex-col sm:flex-row items-center justify-between rounded-b-2xl gap-4">
                    <div className="w-full sm:w-auto flex gap-2">
                        <select className="p-3 w-full sm:w-auto rounded-xl border border-gray-300 font-medium outline-none bg-white" defaultValue={item.status}>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="ready">Ready for Sunday</option>
                            <option value="completed">Completed (Spoken)</option>
                            <option value="archived">Archived</option>
                        </select>
                    </div>
                    <div className="flex w-full sm:w-auto gap-3">
                        <button onClick={onClose} className="flex-1 sm:flex-none px-6 py-3 rounded-xl text-gray-600 font-medium hover:bg-gray-200 transition-colors">Cancel</button>
                        <button className="flex-1 sm:flex-none btn-primary px-6 py-3">Save</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
