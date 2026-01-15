import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/Shared/Button';
import { Input } from '../components/Shared/Input';
import { User, Lock, Mail, Phone } from 'lucide-react';

const Signup: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock Signup
        localStorage.setItem('user', JSON.stringify({ name: formData.name, email: formData.email }));
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#f9f9f9] p-4">
            <div className="mb-8 text-center">
                <h1 className="text-[var(--color-primary)] text-4xl font-bold">
                    FedEx<span className="text-[var(--color-secondary)]">.</span>
                </h1>
            </div>

            <div className="w-full max-w-[450px] bg-white p-8 rounded-lg shadow-lg">
                <h2 className="mb-6 text-2xl text-[#333]">Create Account</h2>

                <form onSubmit={handleSignup} className="space-y-4">
                    <Input
                        label="Full Name"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        icon={<User size={18} />}
                    />
                    <Input
                        label="Email"
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        icon={<Mail size={18} />}
                    />
                    <Input
                        label="Phone Number"
                        name="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={handleChange}
                        icon={<Phone size={18} />}
                    />
                    <div className="flex gap-4">
                        <Input
                            label="Password"
                            name="password"
                            type="password"
                            placeholder="******"
                            value={formData.password}
                            onChange={handleChange}
                            icon={<Lock size={18} />}
                        />
                        <Input
                            label="Confirm"
                            name="confirmPassword"
                            type="password"
                            placeholder="******"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            icon={<Lock size={18} />}
                        />
                    </div>

                    <Button fullWidth type="submit" size="lg">Create Account</Button>
                </form>

                <div className="mt-6 text-center text-sm">
                    <p className="text-[#666]">
                        Already have an account? <Link to="/login" className="text-[var(--color-secondary)] font-bold">Log In</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
