import React, { useState } from 'react';
import { PublicHeader } from '../components/Shared/PublicHeader';
import { ArrowRight, Box, Search, MapPin, MessageSquare, Briefcase, CornerUpRight, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ChatWidget } from '../components/Shared/ChatWidget';

const LandingPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'rate' | 'track' | 'locations'>('track');
    const navigate = useNavigate();
    const [trackingId, setTrackingId] = useState('');
    const [isChatOpen, setIsChatOpen] = useState(false);

    const handleTrack = () => {
        if (trackingId) {
            navigate(`/tracking?id=${trackingId}`);
        }
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'white', overflowX: 'hidden' }}>
            <PublicHeader onOpenChat={() => setIsChatOpen(true)} />

            {/* Hero Section */}
            <div style={{
                position: 'relative',
                height: '600px',
                width: '100%',
                backgroundImage: 'url("https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2670&auto=format&fit=crop")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                {/* Overlay gradient */}
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.1))' }}></div>

                <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '1200px', padding: '0 2rem' }}>

                    <h1 style={{
                        color: 'white',
                        fontSize: '3.5rem',
                        fontWeight: 300,
                        textAlign: 'center',
                        marginBottom: '3rem',
                        textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                        fontFamily: 'Roboto, sans-serif'
                    }}>
                        Ship, manage, track, deliver
                    </h1>

                    {/* Central Widget */}
                    <div style={{ maxWidth: '850px', margin: '0 auto', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>

                        {/* Tabs */}
                        <div style={{ display: 'flex' }}>
                            <button
                                onClick={() => setActiveTab('rate')}
                                style={{
                                    flex: 1,
                                    height: '100px',
                                    backgroundColor: activeTab === 'rate' ? 'var(--color-primary)' : 'white',
                                    color: activeTab === 'rate' ? 'white' : '#333',
                                    border: 'none',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 700,
                                    letterSpacing: '1px',
                                    cursor: 'pointer',
                                    transition: 'background 0.2s'
                                }}
                            >
                                <Box size={32} strokeWidth={1.5} />
                                RATE & SHIP
                            </button>

                            <button
                                onClick={() => setActiveTab('track')}
                                style={{
                                    flex: 1,
                                    height: '120px', // Active tab is taller visually in design usually, but let's keep even for now or make it pop
                                    backgroundColor: activeTab === 'track' ? 'var(--color-primary)' : 'white',
                                    color: activeTab === 'track' ? 'white' : '#333',
                                    border: 'none',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 700,
                                    letterSpacing: '1px',
                                    cursor: 'pointer',
                                    marginTop: '-10px', // Pop up effect
                                    boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
                                    position: 'relative',
                                    zIndex: 2
                                }}
                            >
                                <Search size={32} strokeWidth={1.5} />
                                TRACK
                            </button>

                            <button
                                onClick={() => setActiveTab('locations')}
                                style={{
                                    flex: 1,
                                    height: '100px',
                                    backgroundColor: activeTab === 'locations' ? 'var(--color-primary)' : 'white',
                                    color: activeTab === 'locations' ? 'white' : '#333',
                                    border: 'none',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    fontSize: '0.875rem',
                                    fontWeight: 700,
                                    letterSpacing: '1px',
                                    cursor: 'pointer',
                                    transition: 'background 0.2s'
                                }}
                            >
                                <MapPin size={32} strokeWidth={1.5} />
                                LOCATIONS
                            </button>
                        </div>

                        {/* Tab Content Area (Tracking) */}
                        {activeTab === 'track' && (
                            <div style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                                backdropFilter: 'blur(10px)',
                                padding: '2rem',
                                display: 'flex',
                                gap: '0',
                                position: 'relative'
                            }}>
                                <input
                                    type="text"
                                    placeholder="TRACKING ID"
                                    value={trackingId}
                                    onChange={(e) => setTrackingId(e.target.value)}
                                    style={{
                                        flex: 1,
                                        padding: '1.25rem',
                                        fontSize: '1rem',
                                        border: 'none',
                                        outline: 'none',
                                        fontWeight: 500,
                                        color: '#333',
                                        fontStyle: 'italic',
                                        backgroundColor: 'white'
                                    }}
                                />
                                <button
                                    onClick={handleTrack}
                                    style={{
                                        backgroundColor: 'var(--color-secondary)',
                                        color: 'white',
                                        padding: '0 3rem',
                                        fontWeight: 800,
                                        fontSize: '1rem',
                                        letterSpacing: '1px',
                                        border: 'none',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}
                                >
                                    TRACK <ArrowRight size={20} />
                                </button>
                            </div>
                        )}
                        {/* Simple placeholders for other tabs to avoid empty state */}
                        {activeTab !== 'track' && (
                            <div style={{ backgroundColor: 'white', padding: '2rem', textAlign: 'center' }}>
                                <p>Module under construction.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Service Icons Bar */}
            <div style={{ padding: '4rem 2rem', backgroundColor: 'white' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>

                    <ServiceIcon icon={<Briefcase size={36} strokeWidth={1} color="var(--color-primary)" />} label="DROP OFF A PACKAGE" />
                    <ServiceIcon icon={<CornerUpRight size={36} strokeWidth={1} color="var(--color-primary)" />} label="REDIRECT A PACKAGE" />
                    <ServiceIcon icon={<MapPin size={36} strokeWidth={1} color="var(--color-primary)" />} label="STORE HOURS AND SERVICES" />
                    <ServiceIcon icon={<AlertTriangle size={36} strokeWidth={1} color="var(--color-primary)" />} label="SERVICE ALERTS" />
                    <ServiceIcon icon={<Box size={36} strokeWidth={1} color="var(--color-primary)" />} label="RETURN A PACKAGE" />

                </div>
            </div>

            {/* Floating Ask FedEx Button */}
            <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 100 }}>
                <button
                    onClick={() => setIsChatOpen(true)}
                    style={{
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '9999px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontWeight: 700,
                        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                        fontSize: '0.875rem',
                        border: 'none',
                        cursor: 'pointer'
                    }}>
                    <MessageSquare size={18} fill="white" /> ASK FEDEX
                </button>
            </div>

            <ChatWidget isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

        </div>
    );
};

const ServiceIcon = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '150px', textAlign: 'center' }}>
        <div style={{ marginBottom: '0.5rem' }}>
            {/* Circle effect could be added here if needed to match exact icons but simple clean icons work well */}
            {icon}
        </div>
        <span style={{
            fontWeight: 800,
            fontSize: '0.75rem',
            color: 'var(--color-primary)',
            letterSpacing: '0.5px',
            lineHeight: '1.4'
        }}>
            {label}
        </span>
    </div>
);

export default LandingPage;
