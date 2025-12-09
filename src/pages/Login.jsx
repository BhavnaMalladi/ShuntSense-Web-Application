import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StorageService } from '../services/StorageService';
import { ArrowLeft } from 'lucide-react';

export default function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const user = StorageService.login(formData.email, formData.password);
        if (user) {
            navigate('/home');
        } else {
            setError('Invalid email or password');
        }
    };

    return (
        <div className="min-h-screen bg-white p-6">
            <button onClick={() => navigate(-1)} className="mb-6 text-slate-500">
                <ArrowLeft />
            </button>

            <h1 className="text-2xl font-bold mb-6 text-slate-900">Welcome Back</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="input-group">
                    <label className="label">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="input"
                        placeholder="john@example.com"
                    />
                </div>

                <div className="input-group">
                    <label className="label">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="input"
                        placeholder="••••••••"
                    />
                </div>

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <button type="submit" className="btn btn-primary w-full mt-6">
                    Log In
                </button>
            </form>
        </div>
    );
}
