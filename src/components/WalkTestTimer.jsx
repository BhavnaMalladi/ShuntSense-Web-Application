import React, { useState, useRef } from 'react';
import { Play, Square, RotateCcw } from 'lucide-react';

export default function WalkTestTimer({ onTimeChange }) {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const timerRef = useRef(null);

    const startTimer = () => {
        if (!isRunning) {
            setIsRunning(true);
            const startTime = Date.now() - time * 1000;
            timerRef.current = setInterval(() => {
                const newTime = (Date.now() - startTime) / 1000;
                setTime(newTime);
                onTimeChange(newTime);
            }, 100); // Update every 100ms
        }
    };

    const stopTimer = () => {
        if (isRunning) {
            clearInterval(timerRef.current);
            setIsRunning(false);
        }
    };

    const resetTimer = () => {
        stopTimer();
        setTime(0);
        onTimeChange(0);
    };

    const handleManualChange = (e) => {
        const val = parseFloat(e.target.value);
        if (!isNaN(val)) {
            setTime(val);
            onTimeChange(val);
        }
    };

    return (
        <div className="card bg-slate-50 border-slate-200">
            <h3 className="font-semibold text-slate-700 mb-2">10-Meter Walk Test</h3>
            <div className="flex flex-col items-center">
                <div className="text-4xl font-mono font-bold text-slate-900 mb-4">
                    {time.toFixed(2)}s
                </div>

                <div className="flex gap-2 mb-4">
                    {!isRunning ? (
                        <button
                            type="button"
                            onClick={startTimer}
                            className="btn btn-primary rounded-full w-12 h-12 flex items-center justify-center p-0"
                        >
                            <Play size={20} className="ml-1" />
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={stopTimer}
                            className="btn bg-red-500 text-white hover:bg-red-600 rounded-full w-12 h-12 flex items-center justify-center p-0"
                        >
                            <Square size={20} />
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={resetTimer}
                        className="btn btn-secondary rounded-full w-12 h-12 flex items-center justify-center p-0"
                    >
                        <RotateCcw size={20} />
                    </button>
                </div>

                <div className="w-full">
                    <label className="label text-xs text-slate-500 text-center">Or enter manually (seconds)</label>
                    <input
                        type="number"
                        step="0.01"
                        value={time > 0 ? time.toFixed(2) : ''}
                        onChange={handleManualChange}
                        className="input text-center"
                        placeholder="0.00"
                    />
                </div>
            </div>
        </div>
    );
}
