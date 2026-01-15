import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { AuthenticatedHeader } from '../components/Dashboard/AuthenticatedHeader';
import { Footer } from '../components/Shared/Footer';
import { ChatWidget } from '../components/Shared/ChatWidget';
import { MessageSquare } from 'lucide-react';

const DashboardLayout: React.FC = () => {
    const [user] = useState<{ name: string, email: string } | null>(() => {
        const stored = localStorage.getItem('user');
        return stored ? JSON.parse(stored) : null;
    });
    const [isChatOpen, setIsChatOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    return (
        <div className="flex flex-col min-h-screen bg-[#f5f5f5]">

            <AuthenticatedHeader userName={user?.name || 'User'} onOpenChat={() => setIsChatOpen(true)} />

            <main className="flex-1">
                <Outlet />
            </main>

            <Footer />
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

export default DashboardLayout;
