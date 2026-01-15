import React from 'react';
import { MessageCircle } from 'lucide-react';

const ChatWidget: React.FC = () => {
    return (
        <button
            className="fixed bottom-8 right-8 bg-[#4d148c] text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-[#330d5e] transition-colors z-50 font-bold"
            onClick={() => window.open('mailto:fedexshippingcenter1@gmail.com', '_blank')}
        >
            <MessageCircle size={24} />
            ASK FEDEX
        </button>
    );
};

export default ChatWidget;
