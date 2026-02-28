import { useState } from 'react';
import axios from 'axios';
import AudioRecorder from '../../components/public/AudioRecorder';
import { MessageCircleHeart, HeartHandshake, CheckCircle2, ArrowRight, ArrowLeft, AlertCircle } from 'lucide-react';

export default function SubmitPage() {
    const [step, setStep] = useState(0); // 0 = Selection, 1 = Details, 2 = Review
    const [type, setType] = useState(null); // 'testimony' or 'prayer'

    // Form fields
    const [countryCode, setCountryCode] = useState('+91');
    const [formData, setFormData] = useState({
        name: '', category: '', original_text: '', phone: '', address: '', is_anonymous: false,
        pastor_reference_date: '', pastor_reference_service: '', urgency: 'normal'
    });

    const [errors, setErrors] = useState({});
    const [audioBlob, setAudioBlob] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const validateStep1 = () => {
        const newErrors = {};
        if (!formData.name && !formData.is_anonymous) newErrors.name = 'Name is required unless anonymous';

        // strictly 10 digits
        if (!formData.phone || formData.phone.length !== 10 || !/^\d+$/.test(formData.phone)) {
            newErrors.phone = '10-digit number required';
        }

        if (!formData.address || formData.address.trim() === '') {
            newErrors.address = 'Required';
        }

        if (!formData.category) {
            newErrors.category = 'Required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (step === 1 && !validateStep1()) return;
        setStep(s => s + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handlePrev = () => {
        setErrors({});
        setStep(s => s - 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const selectType = (selectedType) => {
        setType(selectedType);
        setStep(1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Append country code to phone before submission
            const fullPhone = `${countryCode} ${formData.phone}`;

            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const endpoint = type === 'testimony' ? '/api/public/testimony' : '/api/public/prayer-request';
            const response = await axios.post(`${API_URL}${endpoint}`, {
                ...formData,
                phone: fullPhone,
                category: formData.category || (type === 'testimony' ? 'Healing' : 'Health')
            });

            const submissionId = response.data.id;

            if (audioBlob && submissionId) {
                const audioForm = new FormData();
                audioForm.append('audio', audioBlob, 'recording.webm');
                audioForm.append('submissionId', submissionId);

                await axios.post(`${API_URL}/api/public/upload-audio`, audioForm, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }

            setSuccess(true);
            setStep(3); // success view
        } catch (err) {
            console.error(err);
            alert('There was an error submitting your request. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-[#FCFBF9] flex items-center justify-center p-4">
                <div className="max-w-xl w-full p-12 bg-white rounded-[2rem] shadow-2xl text-center border border-softBorder">
                    <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border border-green-100">
                        <CheckCircle2 className="w-12 h-12" strokeWidth={2.5} />
                    </div>
                    <h2 className="text-4xl font-heading font-bold mb-4 text-textPrimary">Praise the Lord!</h2>
                    <p className="text-gray-600 mb-10 text-lg leading-relaxed">
                        Your {type} has been securely received by the JGM team. We are standing with you in faith.
                    </p>
                    <button onClick={() => window.location.reload()} className="bg-primary text-white px-10 py-4 rounded-xl font-bold shadow-md hover:opacity-90 transition-all active:scale-[0.98]">
                        Return to Start
                    </button>
                </div>
            </div>
        );
    }

    // Dynamic hero text based on step & type
    const heroTitle = step === 0 ? "Share Your Journey" : type === 'testimony' ? "Share Your Testimony" : "Request Prayer";
    const heroSubtitle = step === 0
        ? '"Declare His glory among the nations, His marvelous deeds among all peoples." - Psalm 96:3'
        : type === 'testimony'
            ? "Your story of God's goodness will strengthen the faith of others."
            : "Let our ministry team stand in agreement with you before the Lord.";

    // Provide a distinct gradient for prayer requests for subtle but clear psychological separation
    const gradient = type === 'prayer' && step > 0 ? 'from-[#4A5E6D] to-[#2F3E46]' : 'from-[#6B8E7A] to-[#2F3E46]';

    return (
        <div className="min-h-screen bg-[#FCFBF9] pb-20">
            {/* Elegant Hero Section with Logo */}
            <div className={`bg-gradient-to-br ${gradient} transition-colors duration-1000 pt-16 pb-32 px-4 text-center text-white relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>

                <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center">
                    <img src="/Logo.png" alt="Joshua Generation Ministries" className="h-20 w-auto object-contain mb-8 filter brightness-0 invert opacity-90" />

                    <div className="max-w-3xl space-y-4">
                        <h2 className="text-4xl md:text-6xl font-heading font-bold drop-shadow-lg tracking-tight">{heroTitle}</h2>
                        <p className="text-lg md:text-xl text-white/90 font-medium px-4 leading-relaxed max-w-2xl mx-auto">
                            {heroSubtitle}
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 -mt-20 relative z-20">
                <div className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] p-6 md:p-14 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white/80">

                    {/* Progress Bar (Hidden on selection screen) */}
                    {step > 0 && (
                        <div className="mb-12">
                            <div className="flex justify-between items-center pb-8 border-b border-softBorder/60">
                                {['Details', 'Review'].map((label, idx) => (
                                    <div key={label} className="flex items-center gap-3">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-base transition-all duration-500 shadow-sm ${step > idx + 1 ? 'bg-primary text-white scale-105' : step === idx + 1 ? 'bg-primary/10 text-primary border-2 border-primary scale-110' : 'bg-gray-100 text-gray-400'}`}>
                                            {step > idx + 1 ? <CheckCircle2 size={24} /> : idx + 1}
                                        </div>
                                        <span className={`font-bold tracking-wide hidden sm:block ${step >= idx + 1 ? 'text-textPrimary' : 'text-gray-400'}`}>{label}</span>
                                        {idx < 1 && <div className="hidden sm:block w-16 md:w-48 h-[2px] bg-gray-100 mx-4 rounded-full">
                                            {step > 1 && <div className="h-full bg-primary rounded-full transition-all duration-1000 w-full" />}
                                        </div>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step 0: Selection Floor */}
                    {step === 0 && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 pt-2">
                            <div className="text-center mb-12">
                                <h3 className="text-3xl font-heading font-bold text-textPrimary">How can we support you today?</h3>
                                <p className="text-gray-500 mt-3 text-lg">Select the type of message you wish to securely send.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                                <button
                                    className="group relative flex flex-col items-center justify-center p-12 bg-white rounded-[2rem] border-2 border-gray-100 hover:border-primary/40 hover:bg-[#F9FAF9] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                                    onClick={() => selectType('testimony')}
                                >
                                    <div className="w-24 h-24 rounded-[1.5rem] bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                        <MessageCircleHeart className="w-12 h-12 text-primary" strokeWidth={1.5} />
                                    </div>
                                    <span className="font-heading font-bold text-2xl text-textPrimary mb-3">Testimony</span>
                                    <span className="text-gray-500 text-center leading-relaxed">Share what God has done in your life to encourage the church and give Him glory.</span>

                                    <div className="absolute bottom-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-primary font-bold flex items-center gap-1">
                                        Continue <ArrowRight size={18} />
                                    </div>
                                </button>

                                <button
                                    className="group relative flex flex-col items-center justify-center p-12 bg-white rounded-[2rem] border-2 border-gray-100 hover:border-[#4A5E6D]/40 hover:bg-slate-50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                                    onClick={() => selectType('prayer')}
                                >
                                    <div className="w-24 h-24 rounded-[1.5rem] bg-[#4A5E6D]/10 flex items-center justify-center mb-6 group-hover:bg-[#4A5E6D]/20 transition-colors">
                                        <HeartHandshake className="w-12 h-12 text-[#4A5E6D]" strokeWidth={1.5} />
                                    </div>
                                    <span className="font-heading font-bold text-2xl text-textPrimary mb-3">Prayer Request</span>
                                    <span className="text-gray-500 text-center leading-relaxed">Let our ministry team stand with you in faith for your specific needs.</span>

                                    <div className="absolute bottom-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-[#4A5E6D] font-bold flex items-center gap-1">
                                        Continue <ArrowRight size={18} />
                                    </div>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 1: Form Details */}
                    {step === 1 && (
                        <div className="space-y-10 animate-in fade-in slide-in-from-right-8 duration-500">

                            {/* Personal Details Section */}
                            <div className="bg-orange-50/40 border border-orange-100/60 p-8 rounded-[2rem]">
                                <h3 className="text-xl font-heading font-bold text-textPrimary mb-6 flex items-center gap-3">
                                    <div className="w-2 h-8 bg-orange-300 rounded-full"></div> Personal Details
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                    <div className="md:col-span-2 flex items-center pb-2">
                                        <label className="flex items-center gap-3 cursor-pointer group px-4 py-3 bg-white border border-softBorder rounded-xl w-max hover:border-primary/40 shadow-sm transition-all active:scale-[0.98]">
                                            <div className="relative flex items-center justify-center w-6 h-6">
                                                <input
                                                    type="checkbox"
                                                    className="peer appearance-none w-6 h-6 border-2 border-gray-300 rounded checked:bg-primary checked:border-primary transition-all cursor-pointer"
                                                    checked={formData.is_anonymous}
                                                    onChange={e => {
                                                        const checked = e.target.checked;
                                                        setFormData({ ...formData, is_anonymous: checked, name: checked ? 'Anonymous' : '' });
                                                    }}
                                                />
                                                <CheckCircle2 className="absolute w-5 h-5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" strokeWidth={3} />
                                            </div>
                                            <span className="text-sm font-bold text-gray-700 group-hover:text-primary transition-colors select-none">Submit Anonymously</span>
                                        </label>
                                    </div>

                                    {!formData.is_anonymous && (
                                        <div className="animate-in fade-in duration-300">
                                            <label className="block text-sm font-bold text-gray-700 mb-2 flex justify-between">
                                                Full Name <span className="text-red-500">*</span>
                                                {errors.name && <span className="text-red-500 text-xs font-bold bg-red-50 px-2 py-0.5 rounded">{errors.name}</span>}
                                            </label>
                                            <input
                                                type="text"
                                                className={`input-field ${errors.name ? 'border-red-300 focus:border-red-500 focus:ring-red-100' : ''}`}
                                                placeholder="Your Full Name"
                                                value={formData.name}
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                    )}

                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2 flex justify-between">
                                            Phone Number <span className="text-red-500">*</span>
                                            {errors.phone && <span className="text-red-500 text-xs font-bold bg-red-50 px-2 py-0.5 rounded">{errors.phone}</span>}
                                        </label>
                                        <div className="flex gap-2">
                                            <select
                                                className="input-field w-auto max-w-[110px] sm:max-w-[130px] font-medium bg-white text-gray-700 cursor-pointer"
                                                value={countryCode}
                                                onChange={(e) => setCountryCode(e.target.value)}
                                            >
                                                <option value="+91">🇮🇳 +91</option>
                                                <option value="+1">🇺🇸 +1</option>
                                                <option value="+44">🇬🇧 +44</option>
                                                <option value="+61">🇦🇺 +61</option>
                                                <option value="+971">🇦🇪 +971</option>
                                            </select>
                                            <input
                                                type="tel"
                                                maxLength={10}
                                                className={`input-field w-full ${errors.phone ? 'border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50/20' : ''}`}
                                                placeholder="10-digit number"
                                                value={formData.phone}
                                                onChange={e => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                                            />
                                        </div>
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-bold text-gray-700 mb-2 flex justify-between">
                                            Address <span className="text-red-500">*</span>
                                            {errors.address && <span className="text-red-500 text-xs font-bold bg-red-50 px-2 py-0.5 rounded">{errors.address}</span>}
                                        </label>
                                        <input
                                            type="text"
                                            className={`input-field ${errors.address ? 'border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50/20' : ''}`}
                                            placeholder="Your full residential address"
                                            value={formData.address}
                                            onChange={e => setFormData({ ...formData, address: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Type Specific Section */}
                            <div className="bg-blue-50/30 border border-blue-100/60 p-8 rounded-[2rem]">
                                <h3 className="text-xl font-heading font-bold text-textPrimary mb-6 flex items-center gap-3 capitalize">
                                    <div className={`w-2 h-8 rounded-full ${type === 'prayer' ? 'bg-[#4A5E6D]' : 'bg-primary'}`}></div> {type} Details
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 mb-8">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2 flex justify-between">
                                            Category <span className="text-red-500">*</span>
                                            {errors.category && <span className="text-red-500 text-xs font-bold bg-red-50 px-2 py-0.5 rounded">{errors.category}</span>}
                                        </label>
                                        <select
                                            className={`input-field cursor-pointer ${errors.category ? 'border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50/20' : ''}`}
                                            value={formData.category}
                                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                                        >
                                            <option value="">Select an area...</option>
                                            {type === 'testimony' ? (
                                                <>
                                                    <option value="Healing">Healing / Health</option>
                                                    <option value="Financial">Financial Provision</option>
                                                    <option value="Deliverance">Deliverance</option>
                                                    <option value="Family">Family / Relationships</option>
                                                    <option value="Job">Job / Career</option>
                                                    <option value="Other">Other</option>
                                                </>
                                            ) : (
                                                <>
                                                    <option value="Health">Health / Healing</option>
                                                    <option value="Marriage">Marriage / Relationships</option>
                                                    <option value="Financial">Financial Need</option>
                                                    <option value="Job">Job / Career</option>
                                                    <option value="Family">Family issue</option>
                                                    <option value="Other">Other</option>
                                                </>
                                            )}
                                        </select>
                                    </div>

                                    {type === 'prayer' && (
                                        <div className="animate-in fade-in duration-300">
                                            <label className="block text-sm font-bold text-gray-700 mb-2">Urgency Level</label>
                                            <select className="input-field cursor-pointer font-medium" value={formData.urgency} onChange={e => setFormData({ ...formData, urgency: e.target.value })}>
                                                <option value="normal">Normal (Daily Prayer)</option>
                                                <option value="urgent">Urgent</option>
                                            </select>
                                        </div>
                                    )}
                                </div>

                                {type === 'testimony' && (
                                    <div className="bg-white border border-softBorder p-6 rounded-2xl space-y-4 mb-8 shadow-sm">
                                        <h4 className="font-bold text-sm text-primary flex items-center gap-2 mb-4">
                                            <CheckCircle2 size={18} /> Pastor Declaration Reference <span className="font-normal text-gray-400 bg-gray-50 px-2 py-1 rounded">(Optional)</span>
                                        </h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Date Declared</label>
                                                <input type="date" className="input-field py-3 text-sm cursor-text" value={formData.pastor_reference_date} onChange={e => setFormData({ ...formData, pastor_reference_date: e.target.value })} />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Other Details</label>
                                                <input type="text" placeholder="Service context..." className="input-field py-3 text-sm" value={formData.pastor_reference_service} onChange={e => setFormData({ ...formData, pastor_reference_service: e.target.value })} />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center justify-between">
                                        Written Message
                                        <span className="font-medium text-xs text-gray-400 bg-white border border-gray-100 px-2 py-1 rounded-md shadow-sm">Optional if utilizing audio mapping</span>
                                    </label>
                                    <textarea
                                        rows={5}
                                        className="input-field resize-y p-5 leading-relaxed"
                                        placeholder={`Detail your ${type} here. Your words are powerful...`}
                                        value={formData.original_text}
                                        onChange={e => setFormData({ ...formData, original_text: e.target.value })}
                                    ></textarea>
                                </div>

                                <div className="mt-8 pt-8 border-t border-blue-100/60">
                                    <AudioRecorder onRecordingComplete={setAudioBlob} />
                                </div>
                            </div>

                            <div className="flex justify-between pt-8 border-t border-softBorder/60 mt-8">
                                <button onClick={handlePrev} className="text-gray-500 hover:text-gray-800 px-6 py-4 font-bold transition-all focus:ring-4 focus:ring-gray-100 focus:outline-none flex items-center gap-2 rounded-xl hover:bg-gray-50">
                                    <ArrowLeft size={18} /> Back Selection
                                </button>
                                <button onClick={handleNext} className="bg-textPrimary text-white px-10 py-4 rounded-xl text-lg font-bold hover:bg-gray-800 transition-all active:scale-[0.98] shadow-xl hover:shadow-2xl flex items-center gap-3">
                                    Continue to Review <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Review Screen */}
                    {step === 2 && (
                        <div className="space-y-10 animate-in fade-in slide-in-from-right-8 duration-500">

                            <div className="bg-[#FAF9F7] rounded-[2rem] p-8 md:p-10 border border-softBorder/60 shadow-inner">
                                <h3 className="text-2xl font-heading font-bold mb-8 text-textPrimary flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
                                        <AlertCircle size={20} />
                                    </div>
                                    Please verify your submission
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8 text-sm">
                                    <div className="bg-white p-5 rounded-2xl border border-softBorder/50 shadow-sm transition-all hover:shadow-md">
                                        <span className="text-gray-400 tracking-wider text-xs uppercase block mb-1.5 font-bold">Type</span>
                                        <span className={`font-black text-xl capitalize ${type === 'prayer' ? 'text-[#4A5E6D]' : 'text-primary'}`}>{type}</span>
                                    </div>
                                    <div className="bg-white p-5 rounded-2xl border border-softBorder/50 shadow-sm transition-all hover:shadow-md">
                                        <span className="text-gray-400 tracking-wider text-xs uppercase block mb-1.5 font-bold">Category</span>
                                        <span className="font-bold text-lg text-textPrimary">{formData.category}</span>
                                    </div>
                                    <div className="bg-white p-5 rounded-2xl border border-softBorder/50 shadow-sm transition-all hover:shadow-md">
                                        <span className="text-gray-400 tracking-wider text-xs uppercase block mb-1.5 font-bold">Name</span>
                                        <span className="font-bold text-lg text-textPrimary">{formData.is_anonymous ? 'Anonymous' : formData.name}</span>
                                    </div>
                                    <div className="bg-white p-5 rounded-2xl border border-softBorder/50 shadow-sm transition-all hover:shadow-md">
                                        <span className="text-gray-400 tracking-wider text-xs uppercase block mb-1.5 font-bold">Phone Number</span>
                                        <span className="font-bold text-lg text-textPrimary tracking-wide">{countryCode} {formData.phone}</span>
                                    </div>
                                    <div className="bg-white p-5 rounded-2xl border border-softBorder/50 shadow-sm md:col-span-2 transition-all hover:shadow-md">
                                        <span className="text-gray-400 tracking-wider text-xs uppercase block mb-1.5 font-bold">Address</span>
                                        <span className="font-bold text-lg text-textPrimary">{formData.address}</span>
                                    </div>

                                    {type === 'prayer' && formData.urgency === 'urgent' && (
                                        <div className="bg-red-50/50 p-5 rounded-2xl border border-red-100 shadow-sm md:col-span-2 flex items-center gap-4">
                                            <div className="w-12 h-12 bg-red-100 text-red-500 rounded-full flex items-center justify-center font-bold">!</div>
                                            <div>
                                                <span className="text-red-400 tracking-wider text-xs uppercase block mb-1 font-bold">Urgency Level</span>
                                                <span className="font-black text-xl text-red-700">Urgent Request</span>
                                            </div>
                                        </div>
                                    )}

                                    <div className="bg-white p-5 rounded-2xl border border-softBorder/50 shadow-sm md:col-span-2 flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${audioBlob ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-400'}`}>
                                            <CheckCircle2 size={24} />
                                        </div>
                                        <div>
                                            <span className="text-gray-400 tracking-wider text-xs uppercase block mb-1 font-bold">Audio Attached</span>
                                            <span className="font-bold text-lg text-textPrimary">{audioBlob ? 'Yes, successfully attached' : 'None provided'}</span>
                                        </div>
                                    </div>
                                </div>

                                {formData.original_text && (
                                    <div className="mt-6 bg-white p-6 md:p-8 rounded-2xl border border-softBorder/50 shadow-sm">
                                        <span className="text-gray-400 tracking-wider text-xs uppercase block mb-3 font-bold">Written Message</span>
                                        <p className="text-lg leading-relaxed text-gray-800 whitespace-pre-wrap font-medium">{formData.original_text}</p>
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-col-reverse sm:flex-row justify-between gap-4 pt-4">
                                <button onClick={handlePrev} className="w-full sm:w-auto text-gray-600 bg-white hover:bg-gray-50 hover:text-gray-900 px-8 py-5 font-bold transition-all focus:ring-4 focus:ring-gray-100 focus:outline-none flex justify-center items-center gap-3 rounded-[1.5rem] border-2 border-softBorder shadow-sm" disabled={isSubmitting}>
                                    <ArrowLeft size={20} /> Edit Details
                                </button>
                                <button onClick={handleSubmit} disabled={isSubmitting} className="w-full sm:w-auto btn-primary px-12 py-5 text-xl font-black flex justify-center items-center gap-4 shadow-xl hover:shadow-2xl rounded-[1.5rem]">
                                    {isSubmitting ? (
                                        <>Connecting securely... <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div></>
                                    ) : (
                                        <>Submit {type} <CheckCircle2 size={24} /></>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}
