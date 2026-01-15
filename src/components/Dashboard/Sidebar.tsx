import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, Package, MapPin, Settings, X } from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
    return (
        <>
            {/* Overlay for mobile */}
            <div
                className={`sidebar-overlay ${isOpen ? 'show' : ''}`}
                onClick={onClose}
            />

            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <div className="logo">
                        <span className="logo-text">FedEx<span className="accent">.</span></span>
                    </div>
                    <button className="close-btn" onClick={onClose} aria-label="Close sidebar">
                        <X size={24} />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink to="/dashboard/ship" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <PlusCircle size={20} />
                        <span>Create Shipment</span>
                    </NavLink>

                    <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Package size={20} />
                        <span>Tracking</span>
                    </NavLink>

                    <NavLink to="/dashboard/addresses" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <MapPin size={20} />
                        <span>Address Book</span>
                    </NavLink>
                </nav>

                <div className="sidebar-footer">
                    <NavLink to="/dashboard/settings" className="nav-item">
                        <Settings size={20} />
                        <span>Settings</span>
                    </NavLink>
                </div>
            </aside>
        </>
    );
};
