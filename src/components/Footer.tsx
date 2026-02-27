import React from 'react';

export default function Footer() {
    return (
        <footer style={{ background: 'var(--primary)', color: 'white', padding: '4rem 0' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: '4rem' }}>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1.5rem', letterSpacing: '-0.05em' }}>
                            dscrloan<span style={{ color: 'var(--secondary)' }}>hq</span>
                        </div>
                        <p style={{ opacity: 0.7, fontSize: '0.875rem', lineHeight: '1.6' }}>
                            The premier educational hub and information resource for real estate investors. We empower your growth by providing the tools and data you need to navigate the DSCR lending landscape.
                        </p>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '1.5rem' }}>Education</h4>
                        <ul style={{ listStyle: 'none', display: 'grid', gap: '0.75rem', opacity: 0.7, fontSize: '0.875rem' }}>
                            <li>Understanding DSCR</li>
                            <li>Loan Guidelines</li>
                            <li><a href="/about" style={{ color: 'inherit', textDecoration: 'none' }}>About Us</a></li>
                            <li>Investment Strategies</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '1.5rem' }}>Tools</h4>
                        <ul style={{ listStyle: 'none', display: 'grid', gap: '0.75rem', opacity: 0.7, fontSize: '0.875rem' }}>
                            <li>DSCR Calculator</li>
                            <li>Lender Directory</li>
                            <li>FICO Score Guide</li>
                            <li>Market Analysis</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '1.5rem' }}>Connect</h4>
                        <ul style={{ listStyle: 'none', display: 'grid', gap: '0.75rem', opacity: 0.7, fontSize: '0.875rem' }}>
                            <li>Contact Support</li>
                            <li>Partner Inquiries</li>
                            <li>Media Kit</li>
                            <li>Privacy Policy</li>
                        </ul>
                    </div>
                </div>
                <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center', opacity: 0.7, fontSize: '0.75rem', lineHeight: '1.8' }}>
                    <p style={{ marginBottom: '1rem', fontWeight: '600', color: 'var(--secondary)' }}>LEGAL DISCLOSURE & DISCLAIMER</p>
                    <p style={{ maxWidth: '900px', margin: '0 auto' }}>
                        dscrloanhq is an independent information and education resource. We are NOT a lender, mortgage broker, or financial advisor. We do not originate loans, make credit decisions, or provide financial advice. All information provided is for educational purposes only. Loan rates, terms, and requirements vary by lender and are subject to change without notice. Always consult with a licensed professional before making financial decisions.
                    </p>
                    <div style={{ marginTop: '2rem', padding: '1rem 0', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                        <p style={{ color: '#d4a017', fontWeight: '600', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                            🇺🇸 A Widescope Industries LLC Company — SDVOSB Certified | Service-Disabled Veteran-Owned Small Business
                        </p>
                        <div style={{ marginTop: '0.75rem' }}>
                            <a href="https://www.veteranownedbusiness.com" target="_blank" rel="noopener noreferrer">
                                <img src="https://www.veteranownedbusiness.com/images/banner_links/SDVOSB-Member-Badge-Horizontal.jpg" alt="Veteran Owned Business Directory, Get your free listing, now!" style={{ maxWidth: '200px', height: 'auto' }} />
                            </a>
                        </div>
                    </div>
                    <div style={{ marginTop: '1rem', opacity: 0.5 }}>
                        © 2025 dscrloanhq. All rights reserved. Not affiliated with any government agency.
                    </div>
                </div>
            </div>
        </footer>
    );
}
