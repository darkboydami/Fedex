import React, { useState } from 'react';
import { Button } from '../components/Shared/Button';
import { Input } from '../components/Shared/Input';
import { CheckCircle, CreditCard, Box, MapPin } from 'lucide-react';

const CreateShipment: React.FC = () => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const handleNext = () => setStep(s => s + 1);
    const handleBack = () => setStep(s => s - 1);

    const handleSubmit = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(4); // Success
        }, 1500);
    };

    return (
        <div className="max-w-[800px] mx-auto px-[5%] py-8 md:py-12">
            <h1 className="text-[1.75rem] font-bold mb-6">Create New Shipment</h1>

            {/* Progress Steps */}
            <div className="flex items-center mb-8 text-sm overflow-x-auto pb-2 md:pb-0">
                <div className={`flex items-center gap-2 font-semibold ${step >= 1 ? 'text-[var(--color-primary)]' : 'text-[#999]'}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs ${step >= 1 ? 'bg-[var(--color-primary)]' : 'bg-[#eee]'}`}>1</div>
                    Details
                </div>
                <div className="h-[2px] w-10 bg-[#eee] mx-2 shrink-0" />
                <div className={`flex items-center gap-2 font-semibold ${step >= 2 ? 'text-[var(--color-primary)]' : 'text-[#999]'}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs ${step >= 2 ? 'bg-[var(--color-primary)]' : 'bg-[#eee]'}`}>2</div>
                    Package
                </div>
                <div className="h-[2px] w-10 bg-[#eee] mx-2 shrink-0" />
                <div className={`flex items-center gap-2 font-semibold ${step >= 3 ? 'text-[var(--color-primary)]' : 'text-[#999]'}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs ${step >= 3 ? 'bg-[var(--color-primary)]' : 'bg-[#eee]'}`}>3</div>
                    Payment
                </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
                {step === 1 && (
                    <div>
                        <h2 className="text-xl mb-6 flex items-center gap-2">
                            <MapPin size={20} /> Addresses
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <h3 className="text-base mb-4 text-[#666]">Sender</h3>
                                <Input label="Name" placeholder="Your Name" defaultValue="John Doe" />
                                <Input label="Address" placeholder="123 Sender Ln" />
                                <Input label="Zip Code" placeholder="10001" />
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-base mb-4 text-[#666]">Recipient</h3>
                                <Input label="Name" placeholder="Recipient Name" />
                                <Input label="Address" placeholder="456 Receiver Blvd" />
                                <Input label="Zip Code" placeholder="90210" />
                            </div>
                        </div>
                        <div className="mt-8 flex justify-end">
                            <Button onClick={handleNext}>Next: Package Details</Button>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <h2 className="text-xl mb-6 flex items-center gap-2">
                            <Box size={20} /> Package Info
                        </h2>
                        <div className="max-w-[400px] space-y-4">
                            <Input label="Weight (lbs)" placeholder="1.0" type="number" />
                            <div className="flex gap-4">
                                <Input label="Length (in)" placeholder="10" type="number" />
                                <Input label="Width (in)" placeholder="10" type="number" />
                                <Input label="Height (in)" placeholder="10" type="number" />
                            </div>
                            <Input label="Declared Value ($)" placeholder="100" type="number" />
                        </div>
                        <div className="mt-8 flex justify-between">
                            <Button variant="ghost" onClick={handleBack}>Back</Button>
                            <Button onClick={handleNext}>Next: Payment</Button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div>
                        <h2 className="text-xl mb-6 flex items-center gap-2">
                            <CreditCard size={20} /> Payment Method
                        </h2>

                        <div className="border border-[#e0e0e0] rounded-lg p-4 mb-6 bg-[#fafafa]">
                            <p className="font-semibold mb-2">Total Service Cost: $24.50</p>
                            <p className="text-sm text-[#666]">Standard Overnight Shipping</p>
                        </div>

                        <div className="mb-6">
                            <h3 className="text-base mb-2">Select Card</h3>
                            <div className="p-4 border-2 border-[var(--color-primary)] rounded-lg flex items-center gap-4 bg-[rgba(77,20,140,0.05)]">
                                <CreditCard size={24} color="var(--color-primary)" />
                                <div>
                                    <p className="font-semibold">Visa ending in 4242</p>
                                    <p className="text-sm text-[#666]">Expires 12/28</p>
                                </div>
                                <div className="ml-auto text-[var(--color-primary)] font-semibold">Default</div>
                            </div>
                            <Button variant="ghost" size="sm" className="mt-2 pl-0">+ Add New Card</Button>
                        </div>

                        <div className="mt-8 flex justify-between">
                            <Button variant="ghost" onClick={handleBack}>Back</Button>
                            <Button onClick={handleSubmit} disabled={loading}>
                                {loading ? 'Processing...' : 'Pay & Print Label'}
                            </Button>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div className="text-center py-8">
                        <div className="w-16 h-16 bg-[#dcfce7] rounded-full text-[#166534] flex items-center justify-center mx-auto mb-6">
                            <CheckCircle size={32} />
                        </div>
                        <h2 className="text-2xl mb-4">Shipment Created!</h2>
                        <p className="text-[#666] mb-8">Your tracking number is: <span className="font-bold text-black">7884 1290 3341</span></p>

                        <div className="flex gap-4 justify-center">
                            <Button variant="outline" onClick={() => setStep(1)}>Create Another</Button>
                            <Button onClick={() => window.print()}>Print Label</Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CreateShipment;
