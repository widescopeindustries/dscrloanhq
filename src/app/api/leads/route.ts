import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const resendApiKey = process.env.RESEND_API_KEY!;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, loanAmount, state, propertyType } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !loanAmount || !state || !propertyType) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    // Save to Supabase
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const { error: dbError } = await supabase.from('dscr_leads').insert([
      {
        first_name: firstName,
        last_name: lastName,
        email,
        phone,
        loan_amount: loanAmount,
        state,
        property_type: propertyType,
        created_at: new Date().toISOString(),
      },
    ]);

    if (dbError) {
      console.error('Supabase insert error:', dbError);
      return NextResponse.json({ error: 'Failed to save lead. Please try again.' }, { status: 500 });
    }

    // Send email notification via Resend
    const resend = new Resend(resendApiKey);
    await resend.emails.send({
      from: 'DSCR Loan HQ <leads@dscrloanhq.com>',
      to: 'morelyndon@pm.me',
      subject: `🏠 New DSCR Lead: ${firstName} ${lastName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; border-radius: 12px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%); padding: 24px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 22px;">🏠 New DSCR Lead</h1>
            <p style="color: rgba(255,255,255,0.7); margin: 8px 0 0; font-size: 14px;">dscrloanhq.com</p>
          </div>
          <div style="padding: 32px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #475569; font-size: 13px; width: 40%;">NAME</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 15px;">${firstName} ${lastName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #475569; font-size: 13px;">EMAIL</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 15px;"><a href="mailto:${email}" style="color: #0284c7;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #475569; font-size: 13px;">PHONE</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 15px;"><a href="tel:${phone}" style="color: #0284c7;">${phone}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #475569; font-size: 13px;">LOAN AMOUNT</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 15px;">${loanAmount}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #475569; font-size: 13px;">STATE</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a; font-size: 15px;">${state}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; color: #475569; font-size: 13px;">PROPERTY TYPE</td>
                <td style="padding: 10px 0; color: #0f172a; font-size: 15px;">${propertyType}</td>
              </tr>
            </table>
            <div style="margin-top: 24px; text-align: center;">
              <a href="https://app.supabase.com/project/rkqsqmmheoxafovekolj/editor" 
                 style="display: inline-block; background: #0284c7; color: white; padding: 12px 28px; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 14px;">
                View All Leads in Supabase →
              </a>
            </div>
          </div>
          <div style="padding: 16px; text-align: center; color: #94a3b8; font-size: 12px; border-top: 1px solid #e2e8f0;">
            Submitted ${new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' })} CT via dscrloanhq.com
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: unknown) {
    console.error('Lead submission error:', err);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
