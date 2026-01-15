import React, { useState } from 'react';
import { Search, User, ChevronDown, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AuthenticatedHeaderProps {
    userName: string;
    onOpenChat?: () => void;
}

export const AuthenticatedHeader: React.FC<AuthenticatedHeaderProps> = ({ userName, onOpenChat }) => {
    const [isSupportOpen, setIsSupportOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="h-20 flex items-center justify-between px-[5%] text-white relative z-50 bg-[var(--color-primary)]">
            <div className="flex items-center gap-12">
                <Link to="/" className="text-3xl font-black tracking-tighter decoration-0 text-white">
                    FedEx<span className="text-[var(--color-secondary)]">.</span>
                </Link>

                <nav className="hidden md:flex gap-8 text-sm font-semibold">
                    <div className="flex items-center gap-1 cursor-pointer hover:opacity-90">
                        Shipping <ChevronDown size={14} />
                    </div>
                    <div className="flex items-center gap-1 cursor-pointer hover:opacity-90">
                        Tracking <ChevronDown size={14} />
                    </div>
                    <div className="flex items-center gap-1 cursor-pointer hover:opacity-90">
                        Design & Print <ChevronDown size={14} />
                    </div>
                    <div className="flex items-center gap-1 cursor-pointer hover:opacity-90">
                        Locations <ChevronDown size={14} />
                    </div>
                    <div
                        className="relative"
                        onMouseEnter={() => setIsSupportOpen(true)}
                        onMouseLeave={() => setIsSupportOpen(false)}
                    >
                        <div className="flex items-center gap-1 cursor-pointer py-4 hover:opacity-90">
                            Support <ChevronDown size={14} />
                        </div>

                        {/* Dropdown Menu */}
                        {isSupportOpen && (
                            <div className="absolute top-full left-0 bg-white text-gray-800 min-w-[200px] shadow-lg rounded py-2 z-[200]">
                                <div
                                    onClick={() => {
                                        setIsSupportOpen(false);
                                        onOpenChat?.();
                                    }}
                                    className="px-6 py-3 cursor-pointer border-b border-gray-100 hover:bg-gray-50"
                                >
                                    Live Support Chat
                                </div>
                                <div className="px-6 py-3 cursor-pointer hover:bg-gray-50">
                                    Customer Support
                                </div>
                            </div>
                        )}
                    </div>
                </nav>
            </div>

            <div className="hidden md:flex items-center gap-6 text-sm font-semibold">
                <div className="flex items-center gap-3 cursor-pointer hover:opacity-90">
                    <span className="text-[0.9rem]">{userName}</span>
                    <div className="w-8 h-8 rounded-full border-[1.5px] border-white flex items-center justify-center">
                        <User size={18} fill="white" />
                    </div>
                </div>
                <Search size={22} className="cursor-pointer hover:opacity-90" />
            </div>

            {/* Mobile Menu Toggle */}
            <button
                className="md:hidden text-white"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* Mobile Menu Drawer */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-white text-gray-900 shadow-xl py-4 px-[5%] flex flex-col gap-4 md:hidden z-40 border-t border-gray-100">
                    <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                        <div className="w-8 h-8 rounded-full border border-gray-300 bg-gray-100 flex items-center justify-center text-[var(--color-primary)]">
                            <User size={18} />
                        </div>
                        <span className="text-base font-bold">{userName}</span>
                    </div>

                    <div className="flex flex-col gap-4 text-base font-semibold">
                        <div className="py-2 border-b border-gray-100">Shipping</div>
                        <div className="py-2 border-b border-gray-100">Tracking</div>
                        <div className="py-2 border-b border-gray-100">Design & Print</div>
                        <div className="py-2 border-b border-gray-100">Locations</div>
                        <div className="py-2 border-b border-gray-100" onClick={() => {
                            setIsMobileMenuOpen(false);
                            onOpenChat?.();
                        }}>Support (Live Chat)</div>
                    </div>

                    <div className="flex items-center gap-2 text-gray-600 mt-2">
                        <Search size={20} /> Search
                    </div>
                </div>
            )}
        </header>
    );
};
