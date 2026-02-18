'use client';

import React from 'react';
import { useLeadCapture } from '@/context/LeadCaptureContext';

const lenders = [
    {
        name: "Easy Street Capital",
        type: "Nationwide",
        maxLTV: "80%",
        minFICO: "660",
        speed: "14 Days",
        rating: 4.9,
        features: ["'EasyRent' Specialized Program", "No DTI Required", "Closing in as little as 48hrs"],
        link: "https://www.easystreetcap.com",
        tag: "Best for Real Estate Agents"
    },
    {
        name: "Beeline Loans",
        type: "Nationwide",
        maxLTV: "80%",
        minFICO: "640",
        speed: "10-14 Days",
        rating: 4.8,
        features: ["Fully Digital Process", "Partner Dashboard Tracking", "Business Purpose Specialized"],
        link: "https://beeline.com",
        tag: "Fastest Digital Experience"
    },
    {
        name: "New Silver",
        type: "Nationwide",
        maxLTV: "80%",
        minFICO: "650",
        speed: "5-7 Days",
        rating: 4.8,
        features: ["Instant Proof of Funds", "Flip to Rent Options", "No Appraisal (Selective)"],
        link: "https://newsilver.com",
        tag: "Best for Speed & Tech"
    },
    {
        name: "RCN Capital",
        type: "Nationwide",
        maxLTV: "75%",
        minFICO: "620",
        speed: "21 Days",
        rating: 4.7,
        features: ["Lower FICO Friendly", "Long-Term Rental Focus", "National Footprint"],
        link: "https://rcncapital.com",
        tag: "Most Established"
    },
    {
        name: "Navigator Private Capital",
        type: "Select States",
        maxLTV: "75%",
        minFICO: "660",
        speed: "14-21 Days",
        rating: 4.6,
        features: ["Fix & Flip Hybrid", "Bridge to DSCR", "Personalized Underwriting"],
        link: null,
        tag: "Best for Bridge Loans"
    }
];

export default function LenderDirectory() {
    const { openModal } = useLeadCapture();

    return (
        <div className="section-padding">
            <div className="container">
                <div style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Top DSCR Lenders of 2025</h2>
                    <p style={{ color: 'var(--muted)' }}>We&apos;ve analyzed 50+ lenders to find the best rates and requirements for real estate investors.</p>
                </div>

                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    {lenders.map((l, i) => (
                        <div key={i} className="glass-card animate-fade-in" style={{
                            display: 'grid',
                            gridTemplateColumns: '1.2fr 1fr 1fr 1.5fr 1fr',
                            alignItems: 'center',
                            padding: '1.5rem 2rem',
                            gap: '2rem',
                            transition: 'transform 0.2s ease',
                            cursor: 'pointer',
                            borderLeft: i === 0 ? '4px solid var(--secondary)' : '1px solid var(--glass-border)'
                        }}>
                            <div>
                                <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--secondary)', textTransform: 'uppercase' }}>{l.tag}</span>
                                <h3 style={{ fontSize: '1.25rem', marginTop: '0.25rem' }}>{l.name}</h3>
                                <div style={{ display: 'flex', gap: '0.25rem', marginTop: '0.5rem' }}>
                                    {[...Array(5)].map((_, star) => (
                                        <span key={star} style={{ color: star < Math.floor(l.rating) ? '#f59e0b' : '#cbd5e1' }}>★</span>
                                    ))}
                                    <span style={{ fontSize: '0.875rem', fontWeight: '600', marginLeft: '0.5rem' }}>{l.rating}</span>
                                </div>
                            </div>

                            <div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: '600' }}>MAX LTV</div>
                                <div style={{ fontSize: '1.125rem', fontWeight: '800' }}>{l.maxLTV}</div>
                            </div>

                            <div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: '600' }}>MIN FICO</div>
                                <div style={{ fontSize: '1.125rem', fontWeight: '800' }}>{l.minFICO}</div>
                            </div>

                            <div>
                                <ul style={{ listStyle: 'none', fontSize: '0.875rem', display: 'grid', gap: '0.25rem' }}>
                                    {l.features.map((f, fi) => (
                                        <li key={fi} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <span style={{ color: 'var(--secondary)' }}>✓</span> {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div style={{ textAlign: 'right' }}>
                                {l.link ? (
                                    <a
                                        href={l.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary"
                                        style={{ width: '100%', fontSize: '0.875rem', display: 'block', textAlign: 'center', textDecoration: 'none' }}
                                    >
                                        See Requirements
                                    </a>
                                ) : (
                                    <button
                                        className="btn btn-primary"
                                        style={{ width: '100%', fontSize: '0.875rem' }}
                                        onClick={openModal}
                                    >
                                        See Requirements
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                    <p style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>
                        Looking for state-specific lenders? <a href="/lenders" style={{ color: 'var(--secondary)', fontWeight: '700' }}>View Local Lender Directory →</a>
                    </p>
                </div>
            </div>
        </div>
    );
}
