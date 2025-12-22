import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
    title: 'About Us - Veteran-Owned | DSCR Loan HQ',
    description: 'DSCR Loan HQ is a veteran-owned platform helping real estate investors find trusted DSCR lenders. Learn about our mission of integrity and service.',
    keywords: ['about dscr loan hq', 'veteran owned dscr', 'dscr lender directory'],
    alternates: {
        canonical: '/about',
    },
};

export default function AboutPage() {
    return (
        <main>
            <Navbar />

            {/* Hero Section */}
            <div style={{ background: 'white', borderBottom: '1px solid var(--muted-light)' }}>
                <div className="container" style={{ padding: '160px 1.5rem 80px 1.5rem', textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                        Investors Serving Investors: <br /><span style={{ color: 'var(--secondary)' }}>Built on a Foundation of Service</span>
                    </h1>
                    <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.25rem', color: 'var(--muted)', lineHeight: '1.6' }}>
                        DSCRLoanHQ.com is a veteran-owned platform dedicated to bringing transparency, quality, and trust to the investment property lending industry. We're committed to empowering real estate investors to make confident financing decisions.
                    </p>
                </div>
            </div>

            {/* Our Mission Section */}
            <div style={{ padding: '80px 0', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(15, 23, 42, 0.05) 100%)' }}>
                <div className="container">
                    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Our Mission</h2>
                        <p style={{ fontSize: '1.125rem', color: 'var(--muted)', lineHeight: '1.8', marginBottom: '2rem' }}>
                            To empower real estate investors with reliable, unbiased information and connect them with the most qualified DSCR lenders in the nation. We believe in <strong style={{ color: 'var(--primary)' }}>integrity, service, and a transparent process</strong> — because choosing the right financing is one of the most important factors in your investment success.
                        </p>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', background: 'white', padding: '0.75rem 1.5rem', borderRadius: '100px', border: '1px solid var(--glass-border)', boxShadow: 'var(--card-shadow)' }}>
                            <span style={{ color: 'var(--secondary)', fontWeight: '700' }}>✓</span>
                            <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>Serving Investors with Honor and Transparency</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Veteran-Owned Section */}
            <div style={{ padding: '80px 0', background: 'white' }}>
                <div className="container">
                    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>
                            A Service-Disabled Veteran-Owned Small Business
                        </h2>

                        <div className="glass-card" style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1.5fr', overflow: 'hidden', padding: '0' }}>
                            <div style={{ background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.05) 0%, rgba(15, 23, 42, 0.1) 100%)', padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                                <div style={{ width: '150px', height: '150px', background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)' }}>
                                    <span style={{ fontSize: '0.875rem', fontWeight: '800', color: 'var(--primary)' }}>SBA CERTIFIED<br /><span style={{ color: 'var(--secondary)' }}>SDVOSB</span></span>
                                </div>
                                <div style={{ fontSize: '0.875rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '0.5rem' }}>Verify Our Certification</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>U.S. Small Business Administration</div>
                            </div>
                            <div style={{ padding: '3rem' }}>
                                <p style={{ fontSize: '1.125rem', color: 'var(--muted)', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                                    DSCRLoanHQ.com is proudly owned and operated by <strong style={{ color: 'var(--primary)' }}>Widescope Industries LLC</strong>, a Service-Disabled Veteran-Owned Small Business (SDVOSB) officially certified by the U.S. Small Business Administration (SBA).
                                </p>
                                <p style={{ fontSize: '1.125rem', color: 'var(--muted)', lineHeight: '1.7', marginBottom: '2rem' }}>
                                    This certification reflects our core values: <strong style={{ color: 'var(--primary)' }}>integrity, discipline, and an unwavering commitment to service</strong>. These principles guide our mission to serve the investor community with honor and transparency.
                                </p>
                                <div style={{ background: 'var(--muted-light)', borderLeft: '4px solid var(--secondary)', padding: '1.5rem', borderRadius: '0 8px 8px 0' }}>
                                    <p style={{ fontSize: '0.925rem', color: 'var(--primary)', fontWeight: '500', fontStyle: 'italic' }}>
                                        "New Uniform, New Mission, Same Honor and Integrity throughout."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Values Section */}
            <div style={{ padding: '80px 0', background: 'var(--muted-light)' }}>
                <div className="container">
                    <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '4rem' }}>What Drives Us</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', background: 'white' }}>
                            <div style={{ width: '60px', height: '60px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto', fontSize: '1.5rem' }}>★</div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Our Purpose</h3>
                            <p style={{ color: 'var(--muted)', lineHeight: '1.6' }}>
                                To provide real estate investors with a comprehensive, unbiased, and free resource to find trusted DSCR lenders nationwide.
                            </p>
                        </div>
                        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', background: 'white' }}>
                            <div style={{ width: '60px', height: '60px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto', fontSize: '1.5rem' }}>◈</div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Our Values</h3>
                            <p style={{ color: 'var(--muted)', lineHeight: '1.6' }}>
                                Honesty, transparency, and a commitment to quality. We operate with the same integrity that defines our veteran leadership.
                            </p>
                        </div>
                        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', background: 'white' }}>
                            <div style={{ width: '60px', height: '60px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto', fontSize: '1.5rem' }}>👥</div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Our Community</h3>
                            <p style={{ color: 'var(--muted)', lineHeight: '1.6' }}>
                                We are investors serving investors. Our goal is to strengthen our investment community by promoting fair lending and professional growth.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
