import React from 'react';
import { Menu, Search, Bell, User } from 'lucide-react';
import './Header.css';

interface HeaderProps {
    onMenuClick: () => void;
    user?: { name: string; email: string } | null;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, user }) => {
    return (
        <header className="dashboard-header">
            <button className="menu-btn" onClick={onMenuClick}>
                <Menu size={24} />
            </button>

            <div className="header-search">
                <Search size={18} className="search-icon" />
                <input type="text" placeholder="Search tracking numbers..." className="search-input" />
            </div>

            <div className="header-actions">
                <button className="icon-btn">
                    <Bell size={20} />
                    <span className="badge">2</span>
                </button>

                <div className="user-profile">
                    <div className="user-avatar">
                        <User size={20} />
                    </div>
                    <span className="user-name">{user?.name || 'User'}</span>
                </div>
            </div>
        </header>
    );
};
