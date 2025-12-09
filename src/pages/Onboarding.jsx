import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

const slides = [
    {
        title: "Welcome to ShuntSense",
        description: "Your companion for managing Normal Pressure Hydrocephalus (NPH).",
        image: "https://placehold.co/600x400/0ea5e9/ffffff?text=Welcome"
    },
    {
        title: "Track Your Symptoms",
        description: "Log your daily symptoms and monitor your progress over time.",
        image: "https://placehold.co/600x400/6366f1/ffffff?text=Track"
    },
    {
        title: "Stay Informed",
        description: "Access resources and learn more about NPH management.",
        image: "https://placehold.co/600x400/14b8a6/ffffff?text=Learn"
    }
];

export default function Onboarding() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const navigate = useNavigate();

    const nextSlide = () => {
        if (currentSlide < slides.length - 1) {
            setCurrentSlide(currentSlide + 1);
        } else {
            navigate('/auth-choice');
        }
    };

    return (
        <div className="h-screen flex flex-col" style={{ backgroundColor: 'var(--surface)' }}>
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <img
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].title}
                    className="w-full max-w-sm mb-10"
                    style={{ borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-md)' }}
                />
                <h1 style={{ color: 'var(--text-main)', marginBottom: '1rem' }}>
                    {slides[currentSlide].title}
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '24rem', margin: '0 auto 2.5rem' }}>
                    {slides[currentSlide].description}
                </p>

                <div className="flex gap-2 mb-10">
                    {slides.map((_, index) => (
                        <div
                            key={index}
                            style={{
                                height: '6px',
                                width: index === currentSlide ? '24px' : '6px',
                                borderRadius: '3px',
                                backgroundColor: index === currentSlide ? 'var(--primary)' : 'var(--border)',
                                transition: 'all 0.3s ease'
                            }}
                        />
                    ))}
                </div>
            </div>

            <div className="p-6" style={{ paddingBottom: '2rem' }}>
                <button
                    onClick={nextSlide}
                    className="btn btn-primary w-full flex items-center justify-center gap-2"
                    style={{ padding: '0.875rem 1.5rem', fontSize: '1rem' }}
                >
                    {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
                    {currentSlide === slides.length - 1 ? <Check size={18} /> : <ArrowRight size={18} />}
                </button>
            </div>
        </div>
    );
}
