import React from 'react';

const features = [
    {
        title: "No Income Verification",
        description: "Instead of tax returns and pay stubs, DSCR programs qualify investors based on the property's rental income, not personal finances.",
        icon: "💰"
    },
    {
        title: "Fast Investor Closing",
        description: "The streamlined process and dedicated investor-focused underwriting allow these programs to close deals significantly faster than conventional loans.",
        icon: "⚡"
    },
    {
        title: "Portfolio Scaling",
        description: "Unlike conventional limits, DSCR financing allows professional investors to scale their portfolios indefinitely with the right capital partners.",
        icon: "🏢"
    }
];

const faqs = [
    {
        q: "What is a DSCR Loan?",
        a: "A DSCR (Debt Service Coverage Ratio) loan is a mortgage for real estate investors that uses the property's cash flow to qualify for the loan, rather than the borrower's personal income."
    },
    {
        q: "What are the common DSCR loan requirements?",
        a: "Common requirements include a minimum credit score of 620, a down payment of 20-25%, and a DSCR ratio of 1.0 or higher (though some lenders go lower)."
    },
    {
        q: "How are DSCR loan rates determined?",
        a: "Rates are influenced by your credit score, LTV (Loan to Value), and the DSCR ratio of the property. Typically, they are 1-2% higher than conventional owner-occupied rates."
    }
];

export default function Features() {
    return (
        <section className="section-padding">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Why Investors Rely on <span className="gradient-text">dscrloanhq</span></h2>
                    <p style={{ color: 'var(--muted)', maxWidth: '700px', margin: '0 auto' }}>
                        The most comprehensive resource for understanding non-QM lending. We help you decode the complexities of debt service coverage ratio financing.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '6rem' }}>
                    {features.map((f, i) => (
                        <div key={i} className="glass-card" style={{ padding: '2rem' }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{f.icon}</div>
                            <h3 style={{ marginBottom: '1rem' }}>{f.title}</h3>
                            <p style={{ color: 'var(--muted)' }}>{f.description}</p>
                        </div>
                    ))}
                </div>

                <div id="requirements" style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Common Questions & Requirements</h2>
                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        {faqs.map((f, i) => (
                            <div key={i} style={{ padding: '1.5rem', borderBottom: '1px solid var(--muted-light)' }}>
                                <h4 style={{ marginBottom: '0.5rem', fontSize: '1.125rem' }}>{f.q}</h4>
                                <p style={{ color: 'var(--muted)' }}>{f.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
