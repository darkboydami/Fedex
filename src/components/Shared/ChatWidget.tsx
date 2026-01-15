import React, { useState, useEffect, useRef } from 'react';
import { X, Send, MessageSquare } from 'lucide-react';

interface ChatWidgetProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ isOpen, onClose }) => {
    // We use 'chat_messages' key
    const [messages, setMessages] = useState<{ text: string, type: 'user' | 'bot' | 'admin' }[]>([]);
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    // Load initial
    useEffect(() => {
        const loadMessages = () => {
            const stored = localStorage.getItem('chat_messages');
            if (stored) {
                setMessages(JSON.parse(stored));
            } else {
                // Initial welcome msg if clean slate
                const initial = [{ text: 'Hello! How can we help you today?', type: 'bot' as const }];
                setMessages(initial);
                localStorage.setItem('chat_messages', JSON.stringify(initial));
            }
        };

        if (isOpen) {
            loadMessages();
        }

        // Listen for storage events (updates from Admin tab)
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'chat_messages') {
                loadMessages();
            }
        };
        window.addEventListener('storage', handleStorageChange);
        const interval = setInterval(loadMessages, 1000); // Polling for same-browser testing

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            clearInterval(interval);
        }
    }, [isOpen]);

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!inputText.trim()) return;

        const newMsg = { text: inputText, type: 'user' as const };
        const updated = [...messages, newMsg];

        setMessages(updated);
        localStorage.setItem('chat_messages', JSON.stringify(updated));

        setInputText('');

        // Mock auto-reply only if it's the very first user message
        const userMsgCount = updated.filter(m => m.type === 'user').length;
        if (userMsgCount === 1) {
            setTimeout(() => {
                const autoReply = {
                    text: 'Thanks for reaching out. An agent will be with you shortly. You can also contact us at fedexshippingcenter1@gmail.com',
                    type: 'bot' as const
                };
                const withBot = [...updated, autoReply];
                setMessages(withBot);
                localStorage.setItem('chat_messages', JSON.stringify(withBot));
            }, 1000);
        }
    };

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '350px',
            height: '500px',
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 5px 25px rgba(0,0,0,0.15)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 1000,
            overflow: 'hidden',
            border: '1px solid #e0e0e0'
        }}>
            {/* Header */}
            <div style={{
                backgroundColor: 'var(--color-primary)', // Purple
                color: 'white',
                padding: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MessageSquare size={20} />
                    <span style={{ fontWeight: 700 }}>Live Support</span>
                </div>
                <button
                    onClick={onClose}
                    style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
                >
                    <X size={20} />
                </button>
            </div>

            {/* Support Info Banner */}
            <div style={{
                backgroundColor: '#f5f5f5',
                padding: '0.75rem',
                fontSize: '0.8rem',
                color: '#666',
                borderBottom: '1px solid #eee',
                textAlign: 'center'
            }}>
                Direct Email: <a href="mailto:fedexshippingcenter1@gmail.com" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>fedexshippingcenter1@gmail.com</a>
            </div>

            {/* Messages Area */}
            <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {messages.map((msg, idx) => (
                    <div key={idx} style={{
                        alignSelf: msg.type === 'user' ? 'flex-end' : 'flex-start',
                        backgroundColor: msg.type === 'user' ? 'var(--color-secondary)' : (msg.type === 'admin' ? '#4D148C' : '#f0f0f0'),
                        color: (msg.type === 'user' || msg.type === 'admin') ? 'white' : '#333',
                        padding: '0.75rem 1rem',
                        borderRadius: '12px',
                        maxWidth: '85%',
                        fontSize: '0.9rem',
                        lineHeight: '1.4'
                    }}>
                        {msg.type === 'admin' && <div style={{ fontSize: '0.7rem', fontWeight: 700, marginBottom: '0.25rem', opacity: 0.8 }}>SUPPORT AGENT</div>}
                        {msg.text}
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div style={{ padding: '1rem', borderTop: '1px solid #eee', display: 'flex', gap: '0.5rem' }}>
                <input
                    type="text"
                    placeholder="Type your message..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    style={{
                        flex: 1,
                        padding: '0.75rem',
                        borderRadius: '20px',
                        border: '1px solid #ddd',
                        outline: 'none',
                        fontSize: '0.9rem'
                    }}
                />
                <button
                    onClick={handleSend}
                    style={{
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                >
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
};
