'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLeadCapture } from '@/context/LeadCaptureContext';

// Note: metadata must be in a server component; moved to layout if needed

const programs = [
    {
        name: "Navigator Private Capital",
        payout: "$2,000 Per Closing",
        type: "Flat Fee",
        bestFor: "High Payouts",
        description: "Offers a robust referral program covering DSCR, fix and flip, and bridge loans. Known for one of the highest flat-fee structures in the industry.",
        features: ["Fast Approval", "Multiple Loan Products", "Dedicated Support"],
        link: null,
    },
    {
        name: "Beeline Loans",
        payout: "$1,500 Per Closing",
        type: "Flat Fee",
        bestFor: "Transparency",
        description: "Their Realtor Program pays a consistent flat fee for closed DSCR or business loans. Real-time activity tracking via a partner dashboard.",
        features: ["Partner Dashboard", "Activity Tracking", "Simple Sign-up"],
        link: "https://beeline.com",
    },
    {
        name: "Easy Street Capital",
        payout: "50 BPS (0.50%)",
        type: "Basis Points",
        bestFor: "Real Estate Agents",
        description: "Specifically designed for agents and partners to refer clients for 'EasyRent' DSCR loans. Pays on every new borrower's first closed loan.",
        features: ["Specific Agent Program", "Tiered Incentives", "Large Deal Support"],
        link: "https://www.easystreetcap.com",
    },
    {
        name: "New Silver",
        payout: "$50 + 50 BPS",
        type: "Hybrid",
        bestFor: "Volume Partners",
        description: "A unique affiliate program that pays $50 per completed loan application plus 50 basis points on the final closed loan sale.",
        features: ["Lead Compensation", "Closing Commission", "Marketing Tools"],
        link: "https://newsilver.com",
    },
    {
        name: "RCN Capital",
        payout: "Competitive BPS",
        type: "Broker Program",
        bestFor: "Brokers",
        description: "Provides a professional broker referral program that includes their long-term DSCR loan options and short-term bridge financing.",
        features: ["Wholesale Rates", "Broker Portal", "National Footprint"],
        link: "https://rcncapital.com",
    }
];

export default function ReferralsPage() {
    const { openModal } = useLeadCapture();

    return (
        <main>
            <Navbar />

            {/* Hero Section */}
            <section style={{
                paddingTop: '160px',
                paddingBottom: '80px',
                background: 'linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.9)), url("https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1920&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: 'white',
                textAlign: 'center'
            }}>
                <div className="container">
                    <span style={{
                        background: 'rgba(56, 189, 248, 0.1)',
                        color: 'var(--secondary)',
                        padding: '0.5rem 1rem',
                        borderRadius: '100px',
                        fontSize: '0.875rem',
                        fontWeight: '700',
                        border: '1px solid rgba(56, 189, 248, 0.2)',
                        marginBottom: '1.5rem',
                        display: 'inline-block'
                    }}>
                        FOR REAL ESTATE PROFESSIONALS
                    </span>
                    <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', lineHeight: '1.1', maxWidth: '900px', margin: '0 auto 1.5rem auto' }}>
                        Top <span style={{ color: 'var(--secondary)' }}>DSCR Referral</span> Programs of 2025
                    </h1>
                    <p style={{ opacity: 0.8, fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '700px', margin: '0 auto 2.5rem auto' }}>
                        Incentivize your business by partnering with top-tier private lenders. Earn up to $2,000 per closed loan while helping your clients secure easier financing.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <button className="btn btn-primary" style={{ padding: '1rem 2rem' }} onClick={openModal}>Compare Programs</button>
                        <button className="btn btn-outline" style={{ padding: '1rem 2rem', color: 'white', borderColor: 'white' }} onClick={openModal}>How it Works</button>
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section style={{ background: 'white', borderBottom: '1px solid #e2e8f0', padding: '1.5rem 0' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>$2k+</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: '600' }}>MAX PAYOUT</div>
                    </div>
                    <div style={{ width: '1px', height: '30px', background: '#e2e8f0' }}></div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>50 BPS</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: '600' }}>AVG COMMISSION</div>
                    </div>
                    <div style={{ width: '1px', height: '30px', background: '#e2e8f0' }}></div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>Real-Time</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: '600' }}>TRACKING</div>
                    </div>
                </div>
            </section>

            {/* Programs List */}
            <section className="section-padding" style={{ background: '#f8fafc' }}>
                <div className="container">
                    <div style={{ marginBottom: '4rem', maxWidth: '800px' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Compare DSCR Referral Fees</h2>
                        <p style={{ color: 'var(--muted)', fontSize: '1.125rem' }}>
                            Private lenders use referral programs to acquire new investment clients. As a professional, you can leverage these programs to build a secondary revenue stream.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gap: '2rem' }}>
                        {programs.map((prog, i) => (
                            <div key={i} className="glass-card" style={{
                                display: 'grid',
                                gridTemplateColumns: '1.5fr 1fr 1fr 2fr 1fr',
                                padding: '2.5rem',
                                alignItems: 'center',
                                gap: '2rem',
                                background: 'white',
                                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)',
                                borderRadius: '24px',
                                border: '1px solid #e2e8f0'
                            }}>
                                <div>
                                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--secondary)', textTransform: 'uppercase' }}>{prog.bestFor}</span>
                                    <h3 style={{ fontSize: '1.5rem', marginTop: '0.25rem' }}>{prog.name}</h3>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                                        {prog.features.map((f, fi) => (
                                            <span key={fi} style={{ fontSize: '0.7rem', background: '#f1f5f9', padding: '0.25rem 0.5rem', borderRadius: '4px', color: '#64748b', fontWeight: '600' }}>
                                                {f}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: '600' }}>PAYOUT</div>
                                    <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)' }}>{prog.payout}</div>
                                </div>

                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: '600' }}>TYPE</div>
                                    <div style={{ fontSize: '1rem', fontWeight: '600' }}>{prog.type}</div>
                                </div>

                                <div>
                                    <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: '1.6' }}>
                                        {prog.description}
                                    </p>
                                </div>

                                <div style={{ textAlign: 'right' }}>
                                    {prog.link ? (
                                        <a
                                            href={prog.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-primary"
                                            style={{ width: '100%', fontSize: '0.875rem', display: 'block', textAlign: 'center', textDecoration: 'none' }}
                                        >
                                            Join Program
                                        </a>
                                    ) : (
                                        <button
                                            className="btn btn-primary"
                                            style={{ width: '100%', fontSize: '0.875rem' }}
                                            onClick={openModal}
                                        >
                                            Join Program
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section className="section-padding">
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.5rem' }}>How DSCR Referral Programs Work</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem' }}>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: '800', margin: '0 auto 1.5rem auto' }}>1</div>
                            <h3>Apply to Program</h3>
                            <p style={{ color: 'var(--muted)' }}>Register as a partner on the lender&apos;s official portal. Most programs require you to be a licensed agent or real estate professional.</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--secondary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: '800', margin: '0 auto 1.5rem auto' }}>2</div>
                            <h3>Refer Your Clients</h3>
                            <p style={{ color: 'var(--muted)' }}>Provide your unique referral link or introduction to investors looking for non-QM financing for their rental properties.</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: '800', margin: '0 auto 1.5rem auto' }}>3</div>
                            <h3>Get Paid at Closing</h3>
                            <p style={{ color: 'var(--muted)' }}>Once the loan closes, the lender pays your referral fee—either as a flat rate or a percentage of the loan amount.</p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
