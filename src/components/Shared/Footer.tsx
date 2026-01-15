import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-[#333] text-white px-8 pt-12 pb-4 mt-16">
            <div className="max-w-[1200px] mx-auto">

                {/* Top Links Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <div>
                        <h4 className="text-white mb-4 font-bold">Company Information</h4>
                        <ul className="list-none p-0 opacity-80 text-sm leading-8">
                            <li className="cursor-pointer hover:underline">About FedEx</li>
                            <li className="cursor-pointer hover:underline">Careers</li>
                            <li className="cursor-pointer hover:underline">International Holiday Schedule</li>
                            <li className="cursor-pointer hover:underline">Conditions of Carriage</li>
                            <li className="cursor-pointer hover:underline">Binding Corporate Rules</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white mb-4 font-bold">Customer Support</h4>
                        <ul className="list-none p-0 opacity-80 text-sm leading-8">
                            <li className="cursor-pointer hover:underline">Contact Us</li>
                            <li className="cursor-pointer hover:underline">Frequently Asked Questions</li>
                            <li className="cursor-pointer hover:underline">Write to CEO</li>
                            <li className="cursor-pointer hover:underline">Feedback</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white mb-4 font-bold">Language</h4>
                        <div className="flex items-center gap-2 opacity-80 text-sm cursor-pointer hover:opacity-100">
                            <Globe size={18} /> United States
                        </div>
                    </div>
                </div>

                {/* Social & Bottom */}
                <div className="border-t border-[#555] pt-8 flex flex-col gap-6">

                    <div className="flex gap-6 justify-start">
                        <Facebook size={20} color="white" className="cursor-pointer hover:opacity-80" />
                        <Twitter size={20} color="white" className="cursor-pointer hover:opacity-80" />
                        <Instagram size={20} color="white" className="cursor-pointer hover:opacity-80" />
                        <Linkedin size={20} color="white" className="cursor-pointer hover:opacity-80" />
                        <Youtube size={20} color="white" className="cursor-pointer hover:opacity-80" />
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs opacity-60">
                        <p>© FedEx 1995-2026</p>
                        <div className="flex flex-wrap justify-center gap-6">
                            <span className="cursor-pointer hover:underline">Site Map</span>
                            <span className="cursor-pointer hover:underline">Terms of Use</span>
                            <span className="cursor-pointer hover:underline">Privacy & Security</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
