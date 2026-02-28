import { useState, useRef } from 'react';
import { Mic, Square, Play, Pause, Trash2, Upload } from 'lucide-react';

export default function AudioRecorder({ onRecordingComplete }) {
    const [isRecording, setIsRecording] = useState(false);
    const [audioURL, setAudioURL] = useState('');
    const [isUploading, setIsUploading] = useState(false);

    const mediaRecorderRef = useRef(null);
    const chunksRef = useRef([]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);

            mediaRecorderRef.current.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data);
                }
            };

            mediaRecorderRef.current.onstop = () => {
                const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
                const url = URL.createObjectURL(audioBlob);
                setAudioURL(url);
                chunksRef.current = []; // Reset
                handleAudioBlob(audioBlob);
            };

            mediaRecorderRef.current.start();
            setIsRecording(true);
        } catch (err) {
            console.error('Error accessing microphone:', err);
            alert('Could not access microphone');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
        }
    };

    const handleAudioBlob = async (blob) => {
        // In a real flow, we'd upload right away or wait till form submit.
        // We'll pass the blob up to the parent form.
        onRecordingComplete(blob);
    };

    const clearRecording = () => {
        setAudioURL('');
        onRecordingComplete(null);
    };

    return (
        <div className="bg-gray-50 border border-softBorder rounded-xl p-6">
            <h3 className="font-medium text-textPrimary mb-4">Record Audio</h3>

            {!audioURL ? (
                <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-xl relative overflow-hidden transition-all duration-300">
                    {isRecording && (
                        <div className="absolute inset-0 bg-red-50/30 animate-pulse pointer-events-none"></div>
                    )}

                    {isRecording ? (
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="flex gap-1.5 mb-6 items-end h-8">
                                <span className="w-1.5 bg-red-500 rounded-full h-4 animate-pulse" style={{ animationDelay: '0ms' }}></span>
                                <span className="w-1.5 bg-red-500 rounded-full h-8 animate-pulse" style={{ animationDelay: '150ms' }}></span>
                                <span className="w-1.5 bg-red-500 rounded-full h-5 animate-pulse" style={{ animationDelay: '300ms' }}></span>
                                <span className="w-1.5 bg-red-500 rounded-full h-7 animate-pulse" style={{ animationDelay: '450ms' }}></span>
                                <span className="w-1.5 bg-red-500 rounded-full h-3 animate-pulse" style={{ animationDelay: '600ms' }}></span>
                            </div>
                            <button
                                onClick={stopRecording}
                                className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 shadow-xl hover:scale-105 transition-all"
                            >
                                <Square fill="currentColor" size={24} />
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={startRecording}
                            className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white hover:opacity-90 transition-colors shadow-lg hover:-translate-y-1"
                        >
                            <Mic size={28} />
                        </button>
                    )}
                    <p className={`mt-4 text-sm font-medium ${isRecording ? 'text-red-500' : 'text-gray-500'}`}>
                        {isRecording ? 'Recording in progress... Click square to stop.' : 'Click to start recording your testimony'}
                    </p>
                </div>
            ) : (
                <div className="bg-white p-4 rounded-lg border border-softBorder flex items-center justify-between">
                    <audio src={audioURL} controls className="h-10 outline-none" />
                    <button
                        onClick={clearRecording}
                        className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors"
                        title="Delete recording"
                    >
                        <Trash2 size={20} />
                    </button>
                </div>
            )}
        </div>
    );
}
