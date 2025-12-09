import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NPHInfo() {
    const navigate = useNavigate();

    return (
        <div className="p-6 pb-24">
            <header className="flex items-center gap-4 mb-6">
                <button onClick={() => navigate(-1)} className="text-slate-500">
                    <ArrowLeft />
                </button>
                <h1 className="text-2xl font-bold text-slate-900">Manage NPH Symptoms</h1>
            </header>

            <div className="space-y-6">
                <div className="card">
                    <h2 className="text-lg font-bold mb-2 text-slate-900">What is NPH?</h2>
                    <p className="text-slate-600 mb-4">
                        Normal Pressure Hydrocephalus (NPH) is a brain disorder in which excess cerebrospinal fluid (CSF) accumulates in the brain's ventricles, causing thinking and reasoning problems, difficulty walking, and loss of bladder control.
                    </p>
                    <div className="aspect-video bg-slate-200 rounded-lg overflow-hidden mb-4">
                        <iframe
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/vjlqTltcxzo"
                            title="Billy Joel's Diagnosis: What Is Normal Pressure Hydrocephalus (NPH)?"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>

                <div className="card">
                    <h2 className="text-lg font-bold mb-2 text-slate-900">Common Symptoms</h2>
                    <ul className="list-disc list-inside text-slate-600 space-y-2">
                        <li>Gait disturbance (difficulty walking)</li>
                        <li>Mild dementia or cognitive impairment</li>
                        <li>Urinary incontinence</li>
                    </ul>
                </div>

                <button onClick={() => navigate('/resources')} className="btn btn-secondary w-full">
                    View Online Resources
                </button>
            </div>
        </div>
    );
}
