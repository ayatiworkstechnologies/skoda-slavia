import Link from 'next/link';

export const metadata = {
  title: 'Test Drive Requested | Skoda Slavia',
  description: 'Your Skoda Slavia test drive request has been received.',
};

export default function ThankYouPage() {
  return (
    <main className="thank-you-page">
      <section className="thank-you-card" aria-labelledby="thank-you-title">
        <div className="thank-you-mark" aria-hidden="true"><span /></div>
        <p className="thank-you-eyebrow">REQUEST RECEIVED</p>
        <h1 id="thank-you-title">Thank you for choosing Slavia.</h1>
        <p className="thank-you-copy">Your test drive request has been sent successfully. Our dealership team will contact you shortly to confirm your preferred date and time.</p>
        <div className="thank-you-next">
          <span>What happens next?</span>
          <p>Keep your phone nearby. A Skoda representative will call to finalise your appointment.</p>
        </div>
        <Link className="pill pill-primary thank-you-button" href="/">Explore the Slavia <span aria-hidden="true">&#8594;</span></Link>
      </section>
    </main>
  );
}
