import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StorageService } from '../services/StorageService';
import { ArrowLeft, Clock } from 'lucide-react';

export default function SymptomHistory() {
    const navigate = useNavigate();
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        const currentUser = StorageService.getCurrentUser();
        if (!currentUser) return;

        const allLogs = JSON.parse(localStorage.getItem('shuntsense_logs') || '[]');
        const userLogs = allLogs.filter(log => log.userId === currentUser.email);
        // Sort by timestamp desc
        userLogs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setLogs(userLogs);
    }, []);

    return (
        <div className="p-6 pb-24">
            <header className="flex items-center gap-4 mb-6">
                <button onClick={() => navigate(-1)} className="text-slate-500">
                    <ArrowLeft />
                </button>
                <h1 className="text-2xl font-bold text-slate-900">Symptom History</h1>
            </header>

            {logs.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                    <p>No logs found.</p>
                    <button onClick={() => navigate('/symptoms')} className="btn btn-primary mt-4">
                        Log First Symptom
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    {logs.map((log) => (
                        <div key={log.id} className="card">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2 text-slate-500 text-sm">
                                    <Clock size={16} />
                                    <span>{new Date(log.timestamp).toLocaleDateString()} {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <span className={`px-2 py-1 rounded text-xs font-medium ${log.severity === 'Severe' ? 'bg-red-100 text-red-700' :
                                        log.severity === 'Moderate' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-green-100 text-green-700'
                                    }`}>
                                    {log.severity}
                                </span>
                            </div>

                            <div className="grid grid-cols-3 gap-2 mb-3">
                                <div className="text-center p-2 bg-slate-50 rounded">
                                    <div className="text-xs text-slate-500">Cognitive</div>
                                    <div className="font-bold text-slate-900">{log.cognitive}</div>
                                </div>
                                <div className="text-center p-2 bg-slate-50 rounded">
                                    <div className="text-xs text-slate-500">Gait</div>
                                    <div className="font-bold text-slate-900">{log.gait}</div>
                                </div>
                                <div className="text-center p-2 bg-slate-50 rounded">
                                    <div className="text-xs text-slate-500">Urinary</div>
                                    <div className="font-bold text-slate-900">{log.urinary}</div>
                                </div>
                            </div>

                            {log.walkTime > 0 && (
                                <div className="mb-2 text-sm">
                                    <span className="text-slate-500">Walk Test: </span>
                                    <span className="font-medium text-slate-900">{log.walkTime.toFixed(2)}s</span>
                                </div>
                            )}

                            {log.notes && (
                                <div className="text-sm text-slate-600 bg-slate-50 p-2 rounded italic">
                                    "{log.notes}"
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
