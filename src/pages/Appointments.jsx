import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { StorageService } from '../services/StorageService';
import { ArrowLeft, Calendar, MapPin, Trash2 } from 'lucide-react';

export default function Appointments() {
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState([]);
    const [formData, setFormData] = useState({
        date: '',
        time: '',
        location: ''
    });

    useEffect(() => {
        const currentUser = StorageService.getCurrentUser();
        if (!currentUser) return;

        const allApps = JSON.parse(localStorage.getItem('shuntsense_appointments') || '[]');
        const userApps = allApps.filter(a => a.userId === currentUser.email);
        userApps.sort((a, b) => new Date(a.date + 'T' + a.time) - new Date(b.date + 'T' + b.time));
        setAppointments(userApps);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const currentUser = StorageService.getCurrentUser();
        if (!currentUser) return;

        const newApp = {
            ...formData,
            id: Date.now(),
            userId: currentUser.email
        };

        const allApps = JSON.parse(localStorage.getItem('shuntsense_appointments') || '[]');
        allApps.push(newApp);
        localStorage.setItem('shuntsense_appointments', JSON.stringify(allApps));

        setAppointments([...appointments, newApp].sort((a, b) => new Date(a.date + 'T' + a.time) - new Date(b.date + 'T' + b.time)));
        setFormData({ date: '', time: '', location: '' });
    };

    const handleDelete = (id) => {
        const allApps = JSON.parse(localStorage.getItem('shuntsense_appointments') || '[]');
        const updatedApps = allApps.filter(a => a.id !== id);
        localStorage.setItem('shuntsense_appointments', JSON.stringify(updatedApps));
        setAppointments(appointments.filter(a => a.id !== id));
    };

    return (
        <div className="p-6 pb-24">
            <header className="flex items-center gap-4 mb-6">
                <button onClick={() => navigate(-1)} className="text-slate-500">
                    <ArrowLeft />
                </button>
                <h1 className="text-2xl font-bold text-slate-900">Appointments</h1>
            </header>

            <form onSubmit={handleSubmit} className="card mb-8">
                <h3 className="font-semibold mb-4">Add New Appointment</h3>

                <div className="input-group">
                    <label className="label">Date</label>
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="input"
                        required
                    />
                </div>

                <div className="input-group">
                    <label className="label">Time</label>
                    <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="input"
                        required
                    />
                </div>

                <div className="input-group mb-6">
                    <label className="label">Location</label>
                    <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="input"
                        placeholder="Dr. Smith's Office"
                        required
                    />
                </div>


                <div className="flex justify-center">
                    <button type="submit" className="btn btn-primary w-full">
                        Save Appointment
                    </button>
                </div>
            </form>

            <h3 className="font-semibold mb-4 text-slate-900">Upcoming</h3>
            <div className="space-y-4">
                {appointments.length === 0 ? (
                    <p className="text-slate-500 text-center py-4">No appointments scheduled.</p>
                ) : (
                    appointments.map(app => (
                        <div key={app.id} className="card flex justify-between items-center">
                            <div>
                                <div className="flex items-center gap-2 font-medium text-slate-900 mb-1">
                                    <Calendar size={16} style={{ color: 'var(--primary)' }} />
                                    <span>{app.date} at {app.time}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <MapPin size={16} />
                                    <span>{app.location}</span>
                                </div>
                            </div>
                            <button onClick={() => handleDelete(app.id)} className="text-slate-400 hover:text-red-500">
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
