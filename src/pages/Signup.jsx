import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StorageService } from '../services/StorageService';
import { ArrowLeft } from 'lucide-react';

export default function Signup() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        dob: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error when user types
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.dob) newErrors.dob = 'Date of birth is required';
        if (!formData.email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.password) newErrors.password = 'Password is required';
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            if (StorageService.findUser(formData.email)) {
                setErrors({ email: 'User already exists' });
                return;
            }
            StorageService.saveUser(formData);
            StorageService.login(formData.email, formData.password); // Auto login
            navigate('/home');
        }
    };

    return (
        <div className="min-h-screen bg-white p-6">
            <button onClick={() => navigate(-1)} className="mb-6 text-slate-500">
                <ArrowLeft />
            </button>

            <h1 className="text-2xl font-bold mb-6 text-slate-900">Create Account</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="input-group">
                    <label className="label">Full Name (Optional)</label>
                    <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="input"
                        placeholder="John Doe"
                    />
                </div>

                <div className="input-group">
                    <label className="label">Date of Birth</label>
                    <input
                        type="date"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        className={`input ${errors.dob ? 'border-red-500' : ''}`}
                    />
                    {errors.dob && <p className="text-red-500 text-sm mt-1">{errors.dob}</p>}
                </div>

                <div className="input-group">
                    <label className="label">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`input ${errors.email ? 'border-red-500' : ''}`}
                        placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div className="input-group">
                    <label className="label">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className={`input ${errors.password ? 'border-red-500' : ''}`}
                        placeholder="••••••••"
                    />
                    {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                </div>

                <div className="input-group">
                    <label className="label">Confirm Password</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className={`input ${errors.confirmPassword ? 'border-red-500' : ''}`}
                        placeholder="••••••••"
                    />
                    {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
                </div>

                <button
                    type="submit"
                    className="btn btn-primary w-full mt-6"
                    disabled={!formData.email || !formData.password || !formData.confirmPassword || !formData.dob}
                >
                    Create Account
                </button>
            </form>
        </div>
    );
}
