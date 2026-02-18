'use client';

import React from 'react';
import { useLeadCapture } from '@/context/LeadCaptureContext';

export default function Navbar() {
    const { openModal } = useLeadCapture();

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            height: '70px',
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid var(--glass-border)'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '100%' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', letterSpacing: '-0.05em' }}>
                    dscrloan<span style={{ color: 'var(--secondary)' }}>hq</span>
                </div>
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <a href="/#calculator" style={{ fontWeight: '600' }}>Calculator</a>
                    <a href="/lenders" style={{ fontWeight: '600' }}>Lenders</a>
                    <a href="/about" style={{ fontWeight: '600' }}>About</a>
                    <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }} onClick={openModal}>Get Started</button>
                </div>
            </div>
        </nav>
    );
}
