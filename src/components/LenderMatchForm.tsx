'use client';

import React, { useState } from 'react';
import { useLeadCapture } from '@/context/LeadCaptureContext';

export default function LenderMatchForm() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        purpose: '',
        propertyType: '',
        creditScore: '',
        state: '',
        email: ''
    });
    const { openModal } = useLeadCapture();

    const nextStep = () => setStep(step + 1);

    return (
        <div className="glass-card" style={{ padding: '3rem', maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ marginBottom: '2rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--secondary)', marginBottom: '0.5rem' }}>STEP {step} OF 4</div>
                <div style={{ height: '4px', background: '#f1f5f9', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${(step / 4) * 100}%`, background: 'var(--secondary)', transition: 'width 0.3s ease' }}></div>
                </div>
            </div>

            {step === 1 && (
                <div className="animate-fade-in">
                    <h3 style={{ marginBottom: '1.5rem' }}>What is your loan purpose?</h3>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {['Investment Purchase', 'Cash-Out Refinance', 'Rate & Term Refi'].map(p => (
                            <button
                                key={p}
                                onClick={() => { setFormData({ ...formData, purpose: p }); nextStep(); }}
                                className="btn"
                                style={{ border: '1px solid #e2e8f0', background: 'white', color: 'var(--primary)' }}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="animate-fade-in">
                    <h3 style={{ marginBottom: '1.5rem' }}>Property Type?</h3>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {['Single Family', '2-4 Units', '5+ Multi-family', 'Short Term Rental'].map(t => (
                            <button
                                key={t}
                                onClick={() => { setFormData({ ...formData, propertyType: t }); nextStep(); }}
                                className="btn"
                                style={{ border: '1px solid #e2e8f0', background: 'white', color: 'var(--primary)' }}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="animate-fade-in">
                    <h3 style={{ marginBottom: '1.5rem' }}>Approx. Credit Score?</h3>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {['740+', '700-739', '660-699', 'Below 660'].map(c => (
                            <button
                                key={c}
                                onClick={() => { setFormData({ ...formData, creditScore: c }); nextStep(); }}
                                className="btn"
                                style={{ border: '1px solid #e2e8f0', background: 'white', color: 'var(--primary)' }}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {step === 4 && (
                <div className="animate-fade-in">
                    <h3 style={{ marginBottom: '1rem' }}>Find Your Best Matches</h3>
                    <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                        Enter your email to see which top lenders match your profile and download their latest rate sheets.
                    </p>
                    <input
                        type="email"
                        placeholder="your@email.com"
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            borderRadius: 'var(--radius)',
                            border: '1px solid #e2e8f0',
                            marginBottom: '1rem',
                            fontSize: '1rem'
                        }}
                    />
                    <button className="btn btn-secondary" style={{ width: '100%', padding: '1rem' }} onClick={openModal}>
                        Show My Matches →
                    </button>
                    <p style={{ fontSize: '0.65rem', color: 'var(--muted)', marginTop: '1rem' }}>
                        By clicking, you agree to our Terms and authorize up to 3 vetted partners to contact you.
                    </p>
                </div>
            )}
        </div>
    );
}
