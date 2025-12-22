import React from 'react';
import DSCRCalculator from './DSCRCalculator';

export default function Hero() {
    return (
        <section className="section-padding" style={{
            backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.95) 40%, rgba(255,255,255,0.6) 100%), url("/hero-bg.png")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            paddingTop: '150px',
            minHeight: '90vh'
        }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem', alignItems: 'center' }}>
                <div className="animate-fade-in">
                    <span style={{
                        background: 'var(--muted-light)',
                        padding: '0.5rem 1rem',
                        borderRadius: '100px',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: 'var(--secondary)',
                        marginBottom: '1.5rem',
                        display: 'inline-block'
                    }}>
                        #1 DSCR Loan Information Hub
                    </span>
                    <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                        Master Your Portfolio with <span className="gradient-text">dscrloanhq</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--muted)', marginBottom: '2.5rem', maxWidth: '600px' }}>
                        Your ultimate resource for debt service coverage ratio financing. Learn how to qualify with no tax returns or income verification and find the best lending programs today.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn btn-primary" style={{ padding: '1rem 2rem' }}>Get Loan Education</button>
                        <button className="btn" style={{ padding: '1rem 2rem', border: '1px solid var(--muted-light)', background: 'white' }}>Compare Top Rates</button>
                    </div>
                    <div style={{ marginTop: '3rem', display: 'flex', gap: '2rem' }}>
                        <div>
                            <div style={{ fontWeight: '800', fontSize: '1.5rem' }}>1.0+</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>Min. DSCR Req</div>
                        </div>
                        <div>
                            <div style={{ fontWeight: '800', fontSize: '1.5rem' }}>$2M+</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>Max Loan Amount</div>
                        </div>
                        <div>
                            <div style={{ fontWeight: '800', fontSize: '1.5rem' }}>620+</div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>Min. FICO Score</div>
                        </div>
                    </div>
                </div>
                <div id="calculator" className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <DSCRCalculator />
                </div>
            </div>
        </section>
    );
}
