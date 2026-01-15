import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { PublicHeader } from '../components/Shared/PublicHeader';
import { Footer } from '../components/Shared/Footer';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ChatWidget } from '../components/Shared/ChatWidget';

interface Step {
    status: string;
    location?: string;
    date?: string;
    timestamp?: string;
    detail?: string;
    completed?: boolean;
    current?: boolean;
    icon: string;
}

interface TrackingData {
    status: string;
    subStatus: string;
    location: string;
    timestamp: string;
    estimatedDelivery: string;
    deliveryDate: string;
    steps: Step[];
}

const TrackingDetails: React.FC = () => {
    const { id } = useParams(); // For /tracking/:id
    const [searchParams] = useSearchParams();
    const queryId = searchParams.get('id');
    const displayId = id || queryId || '7037632776';
    const [isChatOpen, setIsChatOpen] = useState(false);

    const [mockData] = useState<TrackingData | null>(() => {
        const today = new Date();
        const yesterday = new Date(today); yesterday.setDate(today.getDate() - 1);
        const twoDaysAgo = new Date(today); twoDaysAgo.setDate(today.getDate() - 2);
        const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);

        const formatDate = (date: Date) => {
            return date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: '2-digit' });
        };

        return {
            status: 'OUT FOR DELIVERY', // Updated to match the active state in the image
            subStatus: '',
            location: '',
            timestamp: '',
            estimatedDelivery: 'Estimated between 10:20 AM - 2:20 PM',
            deliveryDate: formatDate(tomorrow),
            steps: [
                {
                    status: 'FROM',
                    location: 'Big pine Gun Club, Marine USA', // Specific Address
                    date: `Label Created ${formatDate(twoDaysAgo)} 9:33 AM`,
                    completed: true,
                    icon: 'dot'
                },
                {
                    status: 'WE HAVE YOUR PACKAGE',
                    location: 'Cash Stash',
                    timestamp: '', // Removed specific timestamp to match image clean style
                    completed: true,
                    icon: 'dot'
                },
                {
                    status: 'ON THE WAY',
                    location: 'Cash Stash', // Keeping consistent with previous step if implied, or generic
                    timestamp: '',
                    completed: true,
                    icon: 'dot'
                },
                {
                    status: 'OUT FOR DELIVERY',
                    location: '',
                    detail: '',
                    current: true, // This is the active one now
                    icon: 'arrow' // Special icon
                },
                {
                    status: 'TO',
                    location: '8400 ZEPHYR ST ARVADA, CO 800005 USA', // Specific Address
                    detail: '',
                    date: `Delivery Date\n${formatDate(today)}\n\nEstimated between`, // Trying to match the text layout
                    completed: false,
                    icon: 'dot'
                }
            ]
        };
    });
    // useEffect removed as data is initialized in state
    useEffect(() => {
        // Log or handle displayId change if needed
    }, [displayId]);

    if (!mockData) return <div>Loading...</div>;

    return (
        <div className="flex flex-col min-h-screen bg-[#f9f9f9]">
            <PublicHeader onOpenChat={() => setIsChatOpen(true)} />

            <div className="flex-1 w-full max-w-[800px] mx-auto px-4 py-8">

                <div className="mb-4">
                    <Link to="/" className="inline-flex items-center gap-2 text-[#333] font-semibold text-sm hover:underline">
                        <ArrowLeft size={16} /> Back to Search
                    </Link>
                </div>

                <div className="bg-white p-0 md:p-8 rounded-md shadow-sm overflow-hidden">
                    {/* Header - Purple Bar for mobile feel or just standard headers? 
                        The image shows a mobile view. We will stick to the existing desktop-ish container 
                        but style the timeline to match. 
                    */}

                    {/* Timeline */}
                    <div className="relative mt-4 pl-4 md:pl-8">

                        {/* Timeline Line */}
                        <div className="absolute left-[26px] top-[10px] bottom-[50px] w-2 bg-[#F2F2F2] z-[1]">
                            {/* Colored part of the line */}
                            <div className="w-full bg-[#4D148C] absolute top-0 left-0" style={{ height: '70%' }}></div>
                        </div>

                        {mockData.steps.map((step: Step, index: number) => {
                            const isCurrent = step.current;
                            const isCompleted = step.completed;

                            return (
                                <div key={index} className={`flex gap-6 mb-8 relative z-[2] ${isCurrent ? 'items-center' : ''}`}>

                                    {/* Icon Column */}
                                    <div className="flex flex-col items-center w-14 shrink-0">
                                        {isCurrent ? (
                                            <div className="w-14 h-14 rounded-full bg-[#4D148C] flex items-center justify-center border-4 border-white shadow-sm -ml-[2px]">
                                                <span className="text-white text-2xl">→</span>
                                            </div>
                                        ) : (
                                            <div className={`w-4 h-4 rounded-full mt-[6px] border-2 border-white ${isCompleted ? 'bg-[#4D148C]' : 'bg-[#E0E0E0]'}`}></div>
                                        )}
                                    </div>

                                    {/* Content Column */}
                                    <div className={`flex-1 ${isCurrent ? 'py-6 px-6 bg-[#F2F2F2] rounded-tl-[30px] rounded-bl-[30px] -ml-8 pl-20' : 'pt-0'}`}>
                                        <h3 className="text-sm font-bold text-[#333] uppercase tracking-wide">
                                            {step.status}
                                        </h3>

                                        {step.location && (
                                            <p className="text-base text-[#333] mt-1 font-normal">{step.location}</p>
                                        )}

                                        {step.date && (
                                            <p className="text-sm text-[#666] mt-1 whitespace-pre-line font-light italic">{step.date}</p>
                                        )}

                                        {step.detail && (
                                            <p className="text-sm text-[#666] mt-1">{step.detail}</p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-8 flex justify-end">
                        <button className="bg-[#4D148C] text-white p-4 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-md flex items-center gap-2 border-none font-bold hover:bg-[#3d1070] transition-colors">
                            <span className="text-2xl">💬</span>
                        </button>
                    </div>

                </div>
            </div>

            <Footer />
            <ChatWidget isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        </div>
    );
};

export default TrackingDetails;
