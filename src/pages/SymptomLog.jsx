import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StorageService } from '../services/StorageService';
import WalkTestTimer from '../components/WalkTestTimer';
import { ArrowLeft } from 'lucide-react';

export default function SymptomLog() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        cognitive: 5,
        gait: 5,
        urinary: 5,
        severity: 'Moderate',
        frequency: 'Weekly',
        trend: 'Stable',
        walkTime: 0,
        notes: ''
    });
    const [walkTestKey, setWalkTestKey] = useState(0); // Key to force timer reset

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSliderChange = (e) => {
        setFormData({ ...formData, [e.target.name]: parseInt(e.target.value) });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const currentUser = StorageService.getCurrentUser();
        if (!currentUser) return;

        const log = {
            ...formData,
            id: Date.now(),
            userId: currentUser.email,
            timestamp: new Date().toISOString()
        };

        // Save to local storage
        let logs = JSON.parse(localStorage.getItem('shuntsense_logs') || '[]');
        logs.push(log);
        localStorage.setItem('shuntsense_logs', JSON.stringify(logs));

        // Reset form to default values
        setFormData({
            date: new Date().toISOString().split('T')[0],
            cognitive: 5,
            gait: 5,
            urinary: 5,
            severity: 'Moderate',
            frequency: 'Weekly',
            trend: 'Stable',
            walkTime: 0,
            notes: ''
        });
        setWalkTestKey(prev => prev + 1); // Force walk test timer to reset

        navigate('/symptoms/history');
    };

    return (
        <div className="p-6 pb-32">
            <header className="flex items-center gap-4 mb-6">
                <button onClick={() => navigate(-1)} className="text-slate-500">
                    <ArrowLeft />
                </button>
                <h1 className="text-2xl font-bold text-slate-900">Log Symptoms</h1>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Sliders */}
                <div className="card">
                    <h3 className="font-semibold mb-4">Core Symptoms (0-10)</h3>

                    <div className="mb-4">
                        <div className="flex justify-between mb-2">
                            <label className="label mb-0">Cognitive Function</label>
                            <span className="font-mono font-bold" style={{ color: 'var(--primary-dark)' }}>{formData.cognitive}</span>
                        </div>
                        <input
                            type="range" name="cognitive" min="0" max="10"
                            value={formData.cognitive} onChange={handleSliderChange}
                            style={{ accentColor: 'var(--primary)' }}
                            className="w-full"
                        />
                    </div>

                    <div className="mb-4">
                        <div className="flex justify-between mb-2">
                            <label className="label mb-0">Gait Abnormalities</label>
                            <span className="font-mono font-bold" style={{ color: 'var(--primary-dark)' }}>{formData.gait}</span>
                        </div>
                        <input
                            type="range" name="gait" min="0" max="10"
                            value={formData.gait} onChange={handleSliderChange}
                            style={{ accentColor: 'var(--primary)' }}
                            className="w-full"
                        />
                    </div>

                    <div className="mb-0">
                        <div className="flex justify-between mb-2">
                            <label className="label mb-0">Urinary Function</label>
                            <span className="font-mono font-bold" style={{ color: 'var(--primary-dark)' }}>{formData.urinary}</span>
                        </div>
                        <input
                            type="range" name="urinary" min="0" max="10"
                            value={formData.urinary} onChange={handleSliderChange}
                            style={{ accentColor: 'var(--primary)' }}
                            className="w-full"
                        />
                    </div>
                </div>

                {/* Walk Test */}
                <WalkTestTimer
                    key={walkTestKey}
                    onTimeChange={(time) => setFormData(prev => ({ ...prev, walkTime: time }))}
                />

                {/* Details */}
                <div className="card">
                    <h3 className="font-semibold mb-4">Details</h3>

                    <div className="input-group">
                        <label className="label">Severity</label>
                        <select name="severity" value={formData.severity} onChange={handleChange} className="input">
                            <option>Mild</option>
                            <option>Moderate</option>
                            <option>Severe</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label className="label">Frequency</label>
                        <select name="frequency" value={formData.frequency} onChange={handleChange} className="input">
                            <option>Daily</option>
                            <option>Weekly</option>
                            <option>Rarely</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label className="label">Onset Trend</label>
                        <select name="trend" value={formData.trend} onChange={handleChange} className="input">
                            <option>Improving</option>
                            <option>Stable</option>
                            <option>Worsening</option>
                        </select>
                    </div>

                    <div className="input-group mb-0">
                        <label className="label">Additional Notes</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            className="input min-h-[100px]"
                            placeholder="Any other observations..."
                        />
                    </div>
                </div>

                <button type="submit" className="btn btn-primary w-full text-lg mb-8">
                    Save Log
                </button>
            </form>
        </div>
    );
}
