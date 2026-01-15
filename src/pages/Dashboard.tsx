import React, { useState } from 'react';
import { ArrowRight, Package, MapPin, Search, RefreshCcw, Clock, AlertTriangle, CornerUpLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import HeroImage from '../assets/fedex_winter_hero.png';

const Dashboard: React.FC = () => {
    const navigate = useNavigate();
    const [trackingId, setTrackingId] = useState('');
    const [activeTab, setActiveTab] = useState<'ship' | 'track' | 'locations'>('track');

    const handleTrack = () => {
        if (trackingId) {
            navigate(`/tracking?id=${trackingId}`);
        }
    };

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <div className="relative w-full h-[500px] flex items-center justify-center">
                {/* Background Image */}
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${HeroImage})` }}
                >
                    {/* Overlay for text readability if needed, though the image seems dark enough usually */}
                    <div className="absolute inset-0 bg-black/20"></div>
                </div>

                {/* Hero Content */}
                <div className="relative z-10 w-full max-w-[1200px] px-4 flex flex-col items-center">

                    <h1 className="text-white text-4xl md:text-5xl font-light mb-12 text-center drop-shadow-md">
                        Ship, manage, track, deliver
                    </h1>

                    {/* Floater Widget */}
                    <div className="w-full max-w-[850px] bg-white rounded shadow-2xl overflow-hidden">

                        {/* Tabs */}
                        <div className="flex">
                            {/* Rate & Ship Tab */}
                            <button
                                onClick={() => setActiveTab('ship')}
                                className={`flex-1 py-8 flex flex-col items-center justify-center gap-3 transition-colors ${activeTab === 'ship'
                                        ? 'bg-[var(--color-primary)] text-white'
                                        : 'bg-white text-[var(--color-primary)] hover:bg-gray-50'
                                    }`}
                            >
                                <Package size={32} strokeWidth={1} />
                                <span className="font-bold tracking-widest text-sm">RATE & SHIP</span>
                            </button>

                            {/* Track Tab */}
                            <button
                                onClick={() => setActiveTab('track')}
                                className={`flex-1 py-8 flex flex-col items-center justify-center gap-3 transition-colors ${activeTab === 'track'
                                        ? 'bg-[var(--color-primary)] text-white'
                                        : 'bg-white text-[var(--color-primary)] hover:bg-gray-50'
                                    }`}
                            >
                                <Search size={32} strokeWidth={1} />
                                <span className="font-bold tracking-widest text-sm">TRACK</span>
                            </button>

                            {/* Locations Tab */}
                            <button
                                onClick={() => setActiveTab('locations')}
                                className={`flex-1 py-8 flex flex-col items-center justify-center gap-3 transition-colors ${activeTab === 'locations'
                                        ? 'bg-[var(--color-primary)] text-white'
                                        : 'bg-white text-[var(--color-primary)] hover:bg-gray-50'
                                    }`}
                            >
                                <MapPin size={32} strokeWidth={1} />
                                <span className="font-bold tracking-widest text-sm">LOCATIONS</span>
                            </button>
                        </div>

                        {/* Content Area (Only Tracking Implemented visually based on screenshot) */}
                        <div className="p-0">
                            {activeTab === 'track' && (
                                <div className="flex flex-col md:flex-row h-[80px]">
                                    <input
                                        type="text"
                                        placeholder="TRACKING ID"
                                        className="flex-1 px-8 text-lg outline-none placeholder:text-gray-400 font-light italic h-full"
                                        value={trackingId}
                                        onChange={(e) => setTrackingId(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleTrack()}
                                    />
                                    <button
                                        onClick={handleTrack}
                                        className="bg-[var(--color-secondary)] text-white font-bold text-lg px-12 tracking-wider flex items-center justify-center gap-2 hover:brightness-110 h-full md:w-auto w-full uppercase"
                                    >
                                        Track <ArrowRight size={24} />
                                    </button>
                                </div>
                            )}

                            {activeTab !== 'track' && (
                                <div className="p-8 text-center text-gray-500">
                                    Feature coming soon...
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>

            {/* Service Icons Section */}
            <div className="w-full max-w-[1200px] mx-auto px-4 py-16">
                <div className="flex flex-wrap justify-center gap-x-12 gap-y-12">

                    {/* Drop off */}
                    <div className="flex flex-col items-center gap-4 group cursor-pointer">
                        <div className="w-20 h-20 rounded-full border-2 border-[var(--color-primary)] flex items-center justify-center text-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-white transition-colors">
                            <Package size={40} strokeWidth={1} />
                        </div>
                        <span className="text-[var(--color-primary)] font-bold text-sm text-center max-w-[120px] uppercase">
                            Drop off a package
                        </span>
                    </div>

                    {/* Redirect */}
                    <div className="flex flex-col items-center gap-4 group cursor-pointer">
                        <div className="w-20 h-20 rounded-full border-2 border-[var(--color-primary)] flex items-center justify-center text-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-white transition-colors">
                            <RefreshCcw size={40} strokeWidth={1} />
                        </div>
                        <span className="text-[var(--color-primary)] font-bold text-sm text-center max-w-[120px] uppercase">
                            Redirect a package
                        </span>
                    </div>

                    {/* Store Hours */}
                    <div className="flex flex-col items-center gap-4 group cursor-pointer">
                        <div className="w-20 h-20 rounded-full border-2 border-[var(--color-primary)] flex items-center justify-center text-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-white transition-colors">
                            <Clock size={40} strokeWidth={1} />
                        </div>
                        <span className="text-[var(--color-primary)] font-bold text-sm text-center max-w-[120px] uppercase">
                            Store Hours and Services
                        </span>
                    </div>

                    {/* Service Alerts */}
                    <div className="flex flex-col items-center gap-4 group cursor-pointer">
                        <div className="w-20 h-20 rounded-full border-2 border-[var(--color-primary)] flex items-center justify-center text-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-white transition-colors">
                            <AlertTriangle size={40} strokeWidth={1} />
                        </div>
                        <span className="text-[var(--color-primary)] font-bold text-sm text-center max-w-[120px] uppercase">
                            Service Alerts
                        </span>
                    </div>

                    {/* Return Package */}
                    <div className="flex flex-col items-center gap-4 group cursor-pointer">
                        <div className="w-20 h-20 rounded-full border-2 border-[var(--color-primary)] flex items-center justify-center text-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-white transition-colors">
                            <CornerUpLeft size={40} strokeWidth={1} />
                        </div>
                        <span className="text-[var(--color-primary)] font-bold text-sm text-center max-w-[120px] uppercase">
                            Return a Package
                        </span>
                    </div>

                </div>
            </div>

            {/* Ask FedEx Button */}
            <div className="fixed bottom-8 right-8 z-50">
                <button className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-full shadow-lg font-bold flex items-center gap-2 hover:bg-[#3d1070] transition-colors">
                    <span className="text-xl">💬</span> ASK FEDEX
                </button>
            </div>

        </div>
    );
};

export default Dashboard;
