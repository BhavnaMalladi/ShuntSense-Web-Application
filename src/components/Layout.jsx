import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Home, ClipboardList, Calendar, Info, MessageCircle } from 'lucide-react';

export default function Layout() {
    const navigate = useNavigate();
    const location = useLocation();

    const navItems = [
        { icon: Home, label: 'Home', path: '/home' },
        { icon: ClipboardList, label: 'Symptoms', path: '/symptoms' },
        { icon: Calendar, label: 'Appointments', path: '/appointments' },
        { icon: Info, label: 'Info', path: '/info' },
        { icon: MessageCircle, label: 'Chat', path: '/chat' },
    ];

    return (
        <div className="min-h-screen pb-20" style={{ backgroundColor: 'var(--background)' }}>
            <Outlet />

            <nav
                className="fixed bottom-0 left-0 right-0 px-6 py-3 flex justify-between items-center z-50"
                style={{
                    backgroundColor: 'var(--surface)',
                    borderTop: '1px solid var(--border-light)',
                    boxShadow: '0 -2px 8px rgba(0, 0, 0, 0.04)'
                }}
            >
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path || location.pathname.startsWith(item.path);
                    return (
                        <button
                            key={item.path}
                            onClick={() => navigate(item.path)}
                            className="flex flex-col items-center gap-1"
                            style={{
                                color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                                transition: 'var(--transition)',
                                padding: '0.375rem 0.5rem',
                                borderRadius: 'var(--radius-sm)'
                            }}
                            onMouseEnter={(e) => {
                                if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)';
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive) e.currentTarget.style.color = 'var(--text-muted)';
                            }}
                        >
                            <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                            <span style={{ fontSize: '0.6875rem', fontWeight: isActive ? 600 : 500 }}>
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </nav>
        </div>
    );
}
