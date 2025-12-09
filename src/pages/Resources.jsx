import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';

export default function Resources() {
    const navigate = useNavigate();

    const resources = [
        { title: "Hydrocephalus Association", url: "https://www.hydroassoc.org" },
        { title: "NPH Support Group", url: "https://www.hydroassoc.org/find-support/" },
        { title: "Find a Specialist", url: "https://www.hydroassoc.org/physician-directory/" },
        { title: "Contact Helpline", url: "https://www.hydroassoc.org/contact-us/" }
    ];

    return (
        <div className="p-6 pb-24">
            <header className="flex items-center gap-4 mb-6">
                <button onClick={() => navigate(-1)} className="text-slate-500">
                    <ArrowLeft />
                </button>
                <h1 className="text-2xl font-bold text-slate-900">Online Resources</h1>
            </header>

            <div className="space-y-4">
                {resources.map((res, index) => (
                    <a
                        key={index}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card flex justify-between items-center hover:bg-slate-50 transition-colors"
                    >
                        <span className="font-medium text-slate-900">{res.title}</span>
                        <ExternalLink size={20} className="text-sky-500" />
                    </a>
                ))}
            </div>
        </div>
    );
}
