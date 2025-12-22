import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LenderDirectory from '@/components/LenderDirectory';
import LenderMatchForm from '@/components/LenderMatchForm';

export const metadata = {
    title: "Best DSCR Lenders of 2025 | Top DSCR Loan Lenders Comparison",
    description: "Find and compare the best DSCR loan lenders nationwide. Review LTV, credit score requirements, and closing speeds for top-rated DSCR lenders.",
    keywords: "best dscr lenders, dscr loan lenders, top dscr lenders, dscr loan lender directory",
    alternates: {
        canonical: '/lenders',
    },
};

export default function LendersPage() {
    return (
        <main>
            <Navbar />

            <section style={{
                paddingTop: '150px',
                paddingBottom: '80px',
                background: 'linear-gradient(135deg, var(--primary) 0%, #1e293b 100%)',
                color: 'white'
            }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: '1.1' }}>Find the Best <span style={{ color: 'var(--secondary)' }}>DSCR Lenders</span> for Your Deal</h1>
                        <p style={{ opacity: 0.8, fontSize: '1.25rem', marginBottom: '2rem' }}>
                            Stop searching and start matching. Our proprietary database tracks the industry's top non-QM lenders so you don't have to.
                        </p>
                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <div>
                                <div style={{ fontWeight: '800', fontSize: '1.5rem' }}>50+</div>
                                <div style={{ opacity: 0.6, fontSize: '0.875rem' }}>Vetted Lenders</div>
                            </div>
                            <div>
                                <div style={{ fontWeight: '800', fontSize: '1.5rem' }}>24hr</div>
                                <div style={{ opacity: 0.6, fontSize: '0.875rem' }}>Avg Match Time</div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <LenderMatchForm />
                    </div>
                </div>
            </section>

            {/* State Filter Placeholder */}
            <section style={{ background: '#f8fafc', padding: '2rem 0', borderBottom: '1px solid #e2e8f0' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: '700', fontSize: '0.875rem' }}>Find Lenders in:</span>
                    {['Texas', 'Florida', 'California', 'Georgia', 'Ohio', 'Michigan'].map(state => (
                        <a key={state} href={`#`} style={{
                            padding: '0.5rem 1rem',
                            background: 'white',
                            borderRadius: '100px',
                            fontSize: '0.875rem',
                            border: '1px solid #e2e8f0',
                            fontWeight: '600',
                            color: 'var(--primary)'
                        }}>
                            {state}
                        </a>
                    ))}
                    <button style={{ border: 'none', background: 'none', color: 'var(--secondary)', fontWeight: '700', cursor: 'pointer' }}>View All States →</button>
                </div>
            </section>

            <LenderDirectory />

            <section className="section-padding" style={{ background: '#f1f5f9' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <h2 style={{ marginBottom: '2rem' }}>How to Choose the Best DSCR Loan Lender</h2>
                    <div style={{ display: 'grid', gap: '2rem' }}>
                        <div>
                            <h3>1. Look for High LTV Limits</h3>
                            <p>Most top lenders offer up to 80% LTV (Loan-to-Value). If you're looking to keep more cash in your pocket, prioritize lenders like Visio or Lima One that support 80% LTV on purchases.</p>
                        </div>
                        <div>
                            <h3>2. Check Minimum DSCR Requirements</h3>
                            <p>While 1.2 may be the industry standard, many lenders in our directory will go down to 1.0 or even "No Ratio" (0.0) for experienced investors with strong credit scores.</p>
                        </div>
                        <div>
                            <h3>3. Speed of Closing</h3>
                            <p>In a competitive market, closing in 14 days vs 30 days is a deal-breaker. Look for lenders with dedicated investor desks and in-house underwriting.</p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
