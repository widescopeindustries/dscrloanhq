'use client';

import React, { useState, useEffect } from 'react';
import { useLeadCapture } from '@/context/LeadCaptureContext';

export default function DSCRCalculator() {
    const [rent, setRent] = useState<number>(2500);
    const [mortgage, setMortgage] = useState<number>(1500);
    const [taxes, setTaxes] = useState<number>(300);
    const [insurance, setInsurance] = useState<number>(100);
    const [hoa, setHoa] = useState<number>(0);
    const [dscr, setDscr] = useState<number>(0);
    const { openModal } = useLeadCapture();

    useEffect(() => {
        const totalDebt = mortgage + taxes + insurance + hoa;
        if (totalDebt > 0) {
            setDscr(Number((rent / totalDebt).toFixed(2)));
        } else {
            setDscr(0);
        }
    }, [rent, mortgage, taxes, insurance, hoa]);

    const getStatusColor = () => {
        if (dscr >= 1.25) return '#10b981'; // Green
        if (dscr >= 1.0) return '#f59e0b'; // Amber
        return '#ef4444'; // Red
    };

    const getStatusMessage = () => {
        if (dscr >= 1.25) return 'Strong Cash Flow - High Approval Odds';
        if (dscr >= 1.0) return 'Meets Minimum Requirements for Most Lenders';
        if (dscr > 0) return 'Below Ideal DSCR - Might Need Higher Down Payment';
        return 'Enter values to calculate';
    };

    return (
        <div className="glass-card animate-fade-in" style={{ padding: '2.5rem', maxWidth: '600px', margin: '0 auto', border: '1px solid rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.7)' }}>
            <h3 style={{ marginBottom: '1.5rem', textAlign: 'center', fontSize: '1.5rem' }}>DSCR Instant Calculator</h3>

            <div style={{ display: 'grid', gap: '1.25rem', marginBottom: '2rem' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '600', color: 'var(--primary)' }}>Monthly Rental Income ($)</label>
                    <input
                        type="number"
                        value={rent}
                        onChange={(e) => setRent(Number(e.target.value))}
                        style={{ width: '100%', padding: '0.875rem', borderRadius: 'var(--radius)', border: '1px solid rgba(0,0,0,0.1)', fontSize: '1rem', background: 'rgba(255,255,255,0.9)' }}
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '600', color: 'var(--primary)' }}>Principal & Interest ($)</label>
                        <input
                            type="number"
                            value={mortgage}
                            onChange={(e) => setMortgage(Number(e.target.value))}
                            style={{ width: '100%', padding: '0.875rem', borderRadius: 'var(--radius)', border: '1px solid rgba(0,0,0,0.1)', fontSize: '1rem', background: 'rgba(255,255,255,0.9)' }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '600', color: 'var(--primary)' }}>Monthly Taxes ($)</label>
                        <input
                            type="number"
                            value={taxes}
                            onChange={(e) => setTaxes(Number(e.target.value))}
                            style={{ width: '100%', padding: '0.875rem', borderRadius: 'var(--radius)', border: '1px solid rgba(0,0,0,0.1)', fontSize: '1rem', background: 'rgba(255,255,255,0.9)' }}
                        />
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '600', color: 'var(--primary)' }}>Insurance ($)</label>
                        <input
                            type="number"
                            value={insurance}
                            onChange={(e) => setInsurance(Number(e.target.value))}
                            style={{ width: '100%', padding: '0.875rem', borderRadius: 'var(--radius)', border: '1px solid rgba(0,0,0,0.1)', fontSize: '1rem', background: 'rgba(255,255,255,0.9)' }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '600', color: 'var(--primary)' }}>HOA / Other ($)</label>
                        <input
                            type="number"
                            value={hoa}
                            onChange={(e) => setHoa(Number(e.target.value))}
                            style={{ width: '100%', padding: '0.875rem', borderRadius: 'var(--radius)', border: '1px solid rgba(0,0,0,0.1)', fontSize: '1rem', background: 'rgba(255,255,255,0.9)' }}
                        />
                    </div>
                </div>
            </div>

            <div style={{ textAlign: 'center', padding: '1.5rem', borderRadius: 'var(--radius)', background: 'var(--muted-light)' }}>
                <p style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>Your Calculated DSCR</p>
                <div style={{ fontSize: '3rem', fontWeight: '800', color: getStatusColor() }}>{dscr}</div>
                <p style={{ fontWeight: '600', marginTop: '0.5rem', color: getStatusColor() }}>{getStatusMessage()}</p>
            </div>

            <button
                className="btn btn-secondary"
                style={{ width: '100%', marginTop: '1.5rem' }}
                onClick={openModal}
            >
                Compare Best Matching Lenders
            </button>
        </div>
    );
}
