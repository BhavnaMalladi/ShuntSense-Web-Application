import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function AuthChoice() {
    const navigate = useNavigate();

    return (
        <div className="h-screen flex flex-col items-center justify-center p-6 bg-white">
            <div className="w-full max-w-md text-center">
                <h1 className="text-3xl font-bold mb-2 text-slate-900">ShuntSense</h1>
                <p className="text-slate-500 mb-12">Manage your NPH journey with confidence.</p>

                <div className="space-y-4">
                    <button
                        onClick={() => navigate('/signup')}
                        className="btn btn-primary w-full"
                    >
                        Create Account
                    </button>

                    <button
                        onClick={() => navigate('/login')}
                        className="btn btn-secondary w-full"
                    >
                        Log In
                    </button>
                </div>
            </div>
        </div>
    );
}
