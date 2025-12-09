import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Bot, User } from 'lucide-react';

export default function Chatbot() {
    const navigate = useNavigate();
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm the ShuntSense assistant. How can I help you today?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Simulate bot response with improved logic
        setTimeout(() => {
            let botText = "I'm here to help with NPH-related questions. You can ask about symptoms, treatments, or how to use this app. For medical advice, please consult your doctor.";
            const lowerInput = userMsg.text.toLowerCase();

            if (lowerInput.includes('nph') || lowerInput.includes('hydrocephalus')) {
                botText = "Normal Pressure Hydrocephalus (NPH) is a condition where excess cerebrospinal fluid (CSF) accumulates in the brain's ventricles. This can cause the classic triad of symptoms: gait disturbance, cognitive impairment, and urinary incontinence.";
            } else if (lowerInput.includes('symptom') || lowerInput.includes('signs')) {
                botText = "The three main symptoms of NPH (Hakim's triad) are: 1) Gait disturbance (difficulty walking), 2) Cognitive impairment (memory/thinking problems), and 3) Urinary incontinence. You can log your symptoms in the 'Symptoms' section.";
            } else if (lowerInput.includes('treatment') || lowerInput.includes('cure') || lowerInput.includes('shunt')) {
                botText = "NPH is often treated with a surgical procedure to place a shunt, which drains excess CSF from the brain. Early diagnosis and treatment can significantly improve symptoms. Please consult with a neurosurgeon for treatment options.";
            } else if (lowerInput.includes('appointment') || lowerInput.includes('doctor')) {
                botText = "You can manage your medical appointments in the 'Appointments' section of this app. It's important to keep regular appointments with your neurologist to monitor your condition.";
            } else if (lowerInput.includes('walk') || lowerInput.includes('test') || lowerInput.includes('gait')) {
                botText = "The 10-Meter Walk Test is a standard way to measure gait speed and track mobility changes over time. You can use the built-in timer in the 'Log Symptoms' section to record your walk test results.";
            } else if (lowerInput.includes('log') || lowerInput.includes('track') || lowerInput.includes('record')) {
                botText = "You can log your daily symptoms using the 'Symptoms' section. This helps you and your doctor track changes over time. Make sure to record cognitive function, gait, urinary function, and your walk test time.";
            } else if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey')) {
                botText = "Hello! How are you feeling today? I can help you with information about NPH, guide you through using this app, or answer questions about symptoms and treatments.";
            } else if (lowerInput.includes('help') || lowerInput.includes('how')) {
                botText = "I can help you with: understanding NPH symptoms, logging your symptoms, scheduling appointments, or learning about NPH treatments. What would you like to know more about?";
            } else if (lowerInput.includes('thank')) {
                botText = "You're welcome! Feel free to ask if you have any other questions about NPH or using this app.";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, text: botText, sender: 'bot' }]);
        }, 800);
    };

    return (
        <div className="flex flex-col h-screen bg-slate-50">
            <header className="flex items-center gap-4 p-4 bg-white border-b border-slate-200 shadow-sm z-10">
                <button onClick={() => navigate(-1)} className="text-slate-500">
                    <ArrowLeft />
                </button>
                <h1 className="text-xl font-bold text-slate-900">Chat Assistant</h1>
            </header>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`flex gap-2 max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div
                                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                                style={{ backgroundColor: msg.sender === 'user' ? 'var(--primary)' : 'var(--secondary)' }}
                            >
                                {msg.sender === 'user' ? <User size={16} color="white" /> : <Bot size={16} color="white" />}
                            </div>
                            <div
                                className={`p-3 rounded-2xl text-sm ${msg.sender === 'user' ? 'rounded-tr-none' : 'rounded-tl-none'}`}
                                style={{
                                    backgroundColor: msg.sender === 'user' ? 'var(--primary)' : 'white',
                                    color: msg.sender === 'user' ? 'white' : 'var(--text-main)',
                                    border: msg.sender === 'bot' ? '1px solid var(--border)' : 'none',
                                    boxShadow: msg.sender === 'bot' ? 'var(--shadow-sm)' : 'none'
                                }}
                            >
                                {msg.text}
                            </div>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="fixed bottom-[70px] left-0 right-0 p-4 bg-white border-t border-slate-200">
                <form onSubmit={handleSend} className="flex items-center gap-2 max-w-4xl mx-auto">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="input flex-1"
                        placeholder="Ask about NPH symptoms or treatments..."
                    />
                    <button
                        type="submit"
                        className="btn btn-primary rounded-full w-12 h-12 flex items-center justify-center p-0 flex-shrink-0"
                        disabled={!input.trim()}
                    >
                        <Send size={20} className="ml-1" />
                    </button>
                </form>
            </div>
        </div>
    );
}
