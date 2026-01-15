import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/Shared/Button';
import { Input } from '../components/Shared/Input';
import { User, Lock } from 'lucide-react';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (email && password) {
            // Mock Auth
            localStorage.setItem('user', JSON.stringify({ name: 'John Doe', email }));
            navigate('/dashboard');
        } else {
            setError('Please enter both email and password.');
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#f9f9f9] p-4">
            <div className="mb-8 text-center">
                <h1 className="text-[var(--color-primary)] text-4xl font-bold">
                    FedEx<span className="text-[var(--color-secondary)]">.</span>
                </h1>
            </div>

            <div className="w-full max-w-[400px] bg-white p-8 rounded-lg shadow-lg">
                <h2 className="mb-6 text-2xl text-[#333]">Sign In</h2>

                <form onSubmit={handleLogin} className="space-y-4">
                    <Input
                        label="User ID or Email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        icon={<User size={18} />}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        icon={<Lock size={18} />}
                    />

                    {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

                    <Button fullWidth type="submit" size="lg">Log In</Button>
                </form>

                <div className="mt-6 text-center text-sm">
                    <p className="text-[#666]">
                        New to FedEx? <Link to="/signup" className="text-[var(--color-secondary)] font-bold">Sign Up</Link>
                    </p>
                </div>
            </div>

            <div className="mt-8 text-center text-[#999] text-xs">
                <p>&copy; 2026 FedEx. All rights reserved.</p>
            </div>
        </div>
    );
};

export default Login;
