import React, { useState, useEffect } from 'react';
import { Footer } from '../components/Shared/Footer';
import { Send, User } from 'lucide-react';

interface Message {
    text: string;
    type: 'user' | 'bot' | 'admin';
    timestamp: number;
}

const AdminSupport: React.FC = () => {
    // We will use a simple localStorage key 'chat_messages' to sync
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputText, setInputText] = useState('');

    useEffect(() => {
        // Load initial
        const loadMessages = () => {
            const stored = localStorage.getItem('chat_messages');
            if (stored) {
                setMessages(JSON.parse(stored));
            }
        };
        loadMessages();

        // Listen for storage events (updates from other tabs)
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'chat_messages') {
                loadMessages();
            }
        };

        window.addEventListener('storage', handleStorageChange);

        // Poll every second just in case (same-tab storage events don't fire)
        const interval = setInterval(loadMessages, 1000);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            clearInterval(interval);
        };
    }, []);

    const handleSend = () => {
        if (!inputText.trim()) return;

        const newMsg: Message = {
            text: inputText,
            type: 'admin',
            timestamp: Date.now()
        };

        const updated = [...messages, newMsg];
        setMessages(updated);
        localStorage.setItem('chat_messages', JSON.stringify(updated));
        setInputText('');
    };

    return (
        <div style={{ backgroundColor: '#f5f5f5', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <div style={{ backgroundColor: '#333', padding: '1rem 5%', color: 'white' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Admin Support Panel</h1>
            </div>

            <div style={{ flex: 1, padding: '2rem 5%', display: 'flex', gap: '2rem' }}>

                {/* Sidebar List (Mock) */}
                <div style={{ width: '300px', backgroundColor: 'white', borderRadius: '8px', padding: '1rem', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                    <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: '#666' }}>Active Sessions</h2>
                    <div style={{
                        padding: '1rem',
                        backgroundColor: '#E8F5E9',
                        borderLeft: '4px solid #4CAF50',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Guest User</div>
                        <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.25rem' }}>Online now</div>
                    </div>
                </div>

                {/* Chat Area */}
                <div style={{ flex: 1, backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', height: '600px' }}>

                    {/* Chat Header */}
                    <div style={{ padding: '1rem', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <User size={20} color="#666" />
                        </div>
                        <div>
                            <div style={{ fontWeight: 700 }}>Guest User</div>
                            <div style={{ fontSize: '0.8rem', color: '#4CAF50' }}>Live via Web Widget</div>
                        </div>
                    </div>

                    {/* Messages */}
                    <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: '#fafafa' }}>
                        {messages.map((msg, idx) => {
                            const isAdmin = msg.type === 'admin';
                            const isBot = msg.type === 'bot';
                            return (
                                <div key={idx} style={{
                                    alignSelf: isAdmin ? 'flex-end' : 'flex-start',
                                    backgroundColor: isAdmin ? '#4D148C' : (isBot ? '#eee' : 'white'),
                                    color: isAdmin ? 'white' : '#333',
                                    padding: '1rem 1.5rem',
                                    borderRadius: '12px',
                                    maxWidth: '70%',
                                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                                    border: (!isAdmin && !isBot) ? '1px solid #eee' : 'none'
                                }}>
                                    {isBot && <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#666', marginBottom: '0.25rem' }}>BOT AUTO-REPLY</div>}
                                    {msg.text}
                                </div>
                            );
                        })}
                    </div>

                    {/* Input */}
                    <div style={{ padding: '1.5rem', borderTop: '1px solid #eee', backgroundColor: 'white', borderRadius: '0 0 8px 8px' }}>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <input
                                type="text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Type your reply here..."
                                style={{ flex: 1, padding: '1rem', borderRadius: '4px', border: '1px solid #ddd', fontSize: '1rem', outline: 'none' }}
                            />
                            <button
                                onClick={handleSend}
                                style={{
                                    backgroundColor: '#4D148C',
                                    color: 'white',
                                    padding: '0 2rem',
                                    fontWeight: 700,
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }}
                            >
                                SEND <Send size={18} />
                            </button>
                        </div>
                    </div>

                </div>

            </div>

            <Footer />
        </div>
    );
};

export default AdminSupport;
