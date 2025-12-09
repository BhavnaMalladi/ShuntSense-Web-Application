import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StorageService } from '../services/StorageService';
import { Plus, Calendar, Activity } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = StorageService.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  if (!user) return null;

  return (
    <div className="p-6">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Hello, {user.fullName ? user.fullName.split(' ')[0] : 'User'}</h1>
          <p className="text-slate-500">How are you feeling today?</p>
        </div>
        <div className="h-10 w-10 bg-sky-100 rounded-full flex items-center justify-center text-sky-600 font-bold">
          {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
        </div>
      </header>

      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Next Appointment</h2>
          <button onClick={() => navigate('/appointments')} className="text-sky-500 text-sm font-medium">Manage</button>
        </div>

        {/* Placeholder for appointment */}
        <div className="card flex items-center gap-4 bg-white">
          <div className="h-12 w-12 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-500">
            <Calendar size={24} />
          </div>
          <div>
            <p className="font-medium text-slate-900">No upcoming appointments</p>
            <p className="text-sm text-slate-500">Schedule one now</p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/symptoms')}
            className="card bg-sky-500 text-white border-none flex flex-col items-center justify-center gap-2 py-6 hover:bg-sky-600 transition-colors"
          >
            <Plus size={32} />
            <span className="font-medium">Log Symptoms</span>
          </button>

          <button
            onClick={() => navigate('/symptoms/history')}
            className="card bg-white flex flex-col items-center justify-center gap-2 py-6 hover:bg-slate-50 transition-colors"
          >
            <Activity size={32} className="text-sky-500" />
            <span className="font-medium text-slate-900">View History</span>
          </button>
        </div>
      </div>
    </div>
  );
}
