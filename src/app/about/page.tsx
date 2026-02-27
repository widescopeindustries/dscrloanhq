import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About DSCR Loan HQ | Veteran-Owned DSCR Lending Resource',
  description: 'DSCR Loan HQ is a veteran-owned resource hub helping real estate investors find and qualify for DSCR loans. SDVOSB certified through the U.S. Small Business Administration.',
};

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      <section style={{ padding: '5rem 0 3rem', background: 'linear-gradient(135deg, #0a1628 0%, #1a2a4a 100%)', color: 'white' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.75rem', fontWeight: '800', marginBottom: '1.5rem', letterSpacing: '-0.03em' }}>
            About DSCR Loan HQ
          </h1>
          <p style={{ fontSize: '1.15rem', opacity: 0.85, lineHeight: '1.8' }}>
            DSCR Loan HQ is a comprehensive resource hub helping real estate investors find and qualify for debt service coverage ratio loans.
          </p>
        </div>
      </section>

      <section style={{ padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>

          <div style={{ marginBottom: '3rem', padding: '2rem', background: 'linear-gradient(135deg, #fdf6e3, #fff9e6)', borderLeft: '4px solid #d4a017', borderRadius: '8px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', color: '#8b6914' }}>
              🇺🇸 Veteran-Owned &amp; Operated
            </h2>
            <p style={{ lineHeight: '1.8', color: '#333' }}>
              DSCR Loan HQ is a DBA of Widescope Industries LLC, a Service-Disabled Veteran-Owned Small Business (SDVOSB) certified through the U.S. Small Business Administration. Our founder served in the United States military and brings the same discipline, integrity, and commitment to excellence to everything we build.
            </p>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>Our Mission</h2>
            <p style={{ lineHeight: '1.8', color: '#444', fontSize: '1.1rem' }}>
              To simplify DSCR lending for real estate investors across America.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>Why Choose Us</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              {[
                { icon: '🛡️', title: 'SDVOSB Certified', desc: 'Verified through the U.S. Small Business Administration' },
                { icon: '🇺🇸', title: 'Veteran-Owned', desc: 'Built with military discipline and integrity' },
                { icon: '🧮', title: 'DSCR Calculator', desc: 'Free tools to evaluate your investment properties' },
                { icon: '📚', title: 'Educational Resources', desc: 'Comprehensive guides to DSCR lending' },
              ].map((item) => (
                <div key={item.title} style={{ padding: '1.5rem', border: '1px solid #e5e7eb', borderRadius: '12px', background: '#fafafa' }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{item.icon}</div>
                  <h3 style={{ fontWeight: '700', marginBottom: '0.5rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: '1.6' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
