'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import LenderDirectory from '@/components/LenderDirectory';
import Footer from '@/components/Footer';
import { useLeadCapture } from '@/context/LeadCaptureContext';

export default function Home() {
  const { openModal } = useLeadCapture();

  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <LenderDirectory />

      {/* Lead Gen Banner */}
      <section style={{ background: 'var(--secondary)', color: 'white', padding: '4rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Ready to master the DSCR lending landscape?</h2>
            <p style={{ opacity: 0.9 }}>Access our full library of guides, calculators, and lender match tools.</p>
          </div>
          <button
            className="btn"
            style={{ background: 'white', color: 'var(--secondary)', padding: '1rem 2.5rem', fontSize: '1.25rem' }}
            onClick={openModal}
          >
            Get Full Access
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
