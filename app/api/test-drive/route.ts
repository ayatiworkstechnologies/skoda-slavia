import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const recipient = 'gopi@ayatiworks.com';

type Booking = {
  name?: unknown;
  city?: unknown;
  dealer?: unknown;
  email?: unknown;
  phone?: unknown;
  date?: unknown;
  timeSlot?: unknown;
  offers?: unknown;
  website?: unknown;
};

const clean = (value: unknown, max = 120) =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

const escapeHtml = (value: string) => value.replace(/[&<>'"]/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;',
}[character] as string));

function smtpConfig() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER || process.env.SMTP_USERNAME;
  const pass = process.env.SMTP_PASS || process.env.SMTP_PASSWORD;
  const port = Number(process.env.SMTP_PORT ?? 587);

  if (!host || !user || !pass || !Number.isInteger(port)) return null;
  return { host, port, secure: process.env.SMTP_SECURE === 'true' || port === 465, auth: { user, pass } };
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as Booking;
    if (clean(body.website)) return NextResponse.json({ ok: true });

    const booking = {
      name: clean(body.name, 80),
      city: clean(body.city, 60),
      dealer: clean(body.dealer, 100),
      email: clean(body.email, 160).toLowerCase(),
      phone: clean(body.phone, 20),
      date: clean(body.date, 10),
      timeSlot: clean(body.timeSlot, 40),
      offers: body.offers === true,
    };

    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email);
    const phoneIsValid = /^[+\d][\d\s()-]{7,18}$/.test(booking.phone);
    const dateIsValid = /^\d{4}-\d{2}-\d{2}$/.test(booking.date);
    if (!booking.name || !booking.city || !booking.dealer || !emailIsValid || !phoneIsValid || !dateIsValid || !booking.timeSlot) {
      return NextResponse.json({ message: 'Please check all required fields and try again.' }, { status: 400 });
    }

    const config = smtpConfig();
    if (!config) {
      console.error('Test-drive email: SMTP host, username, password or port is missing or invalid.');
      return NextResponse.json({ message: 'Email service is not configured yet.' }, { status: 503 });
    }

    const safe = Object.fromEntries(Object.entries(booking).map(([key, value]) => [key, typeof value === 'string' ? escapeHtml(value) : value])) as typeof booking;
    const displayDate = new Intl.DateTimeFormat('en-IN', { dateStyle: 'long', timeZone: 'Asia/Kolkata' }).format(new Date(`${booking.date}T12:00:00+05:30`));
    const rows = [
      ['Customer', safe.name], ['Email', safe.email], ['Mobile', safe.phone], ['City', safe.city],
      ['Dealer', safe.dealer], ['Preferred date', displayDate], ['Time slot', `${safe.timeSlot} IST`],
      ['Marketing consent', booking.offers ? 'Yes' : 'No'],
    ].map(([label, value]) => `<tr><td style="padding:12px 16px;color:#64736e;border-bottom:1px solid #e6ece9;width:38%">${label}</td><td style="padding:12px 16px;color:#151817;font-weight:700;border-bottom:1px solid #e6ece9">${value}</td></tr>`).join('');

    const fromName = process.env.SMTP_FROM_NAME || 'Skoda Slavia Website';
    const fromEmail = process.env.SMTP_FROM_EMAIL || config.auth.user;
    const transporter = nodemailer.createTransport(config);
    await transporter.sendMail({
      from: process.env.SMTP_FROM || `${fromName} <${fromEmail}>`,
      to: recipient,
      replyTo: booking.email,
      subject: `New test drive request — ${booking.name}`,
      text: `New Skoda Slavia test drive request\n\nName: ${booking.name}\nEmail: ${booking.email}\nMobile: ${booking.phone}\nCity: ${booking.city}\nDealer: ${booking.dealer}\nPreferred date: ${displayDate}\nTime slot: ${booking.timeSlot} IST\nMarketing consent: ${booking.offers ? 'Yes' : 'No'}`,
      html: `<!doctype html><html><body style="margin:0;background:#eef3f1;font-family:Arial,sans-serif;color:#151817"><div style="padding:32px 12px"><table role="presentation" style="width:100%;max-width:640px;margin:auto;border-collapse:collapse;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 12px 35px rgba(0,39,29,.10)"><tr><td style="background:#003b2e;padding:30px 34px"><div style="font-size:14px;letter-spacing:3px;font-weight:700;color:#78faae">SKODA SLAVIA</div><h1 style="margin:12px 0 4px;font-size:30px;line-height:1.15;color:#fff">New test drive request</h1><p style="margin:0;color:#c8d9d3">A customer is ready to get behind the wheel.</p></td></tr><tr><td style="padding:26px 24px"><table role="presentation" style="width:100%;border-collapse:collapse;background:#f8faf9;border-radius:10px;overflow:hidden">${rows}</table><p style="margin:24px 8px 4px;color:#64736e;font-size:13px;line-height:1.5">Reply to this email to contact ${safe.name} directly.</p></td></tr><tr><td style="background:#78faae;height:7px;font-size:0">&nbsp;</td></tr></table></div></body></html>`,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Test-drive email failed:', error);
    return NextResponse.json({ message: 'We could not send your request. Please try again.' }, { status: 500 });
  }
}
