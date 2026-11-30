'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';

const features = [
  { image: 'alloy.png', title: '16-inch alloy wheels' },
  { image: 'camera.png', title: '360° area view camera' },
  { image: 'interior.png', title: '6 air bags' },
  { image: 'infotainment.png', title: '25.6 cm infotainment' },
  { image: 'comfort.png', title: 'Rear-seat massagers' },
];
const reasons = [
  { title: 'Distinctive Design', image: 'distinctive-design.png', width: 1004, height: 1004, cutout: false, text: 'Elegant proportions, sculpted lines and a confident road presence.' },
  { title: 'TSI Performance', image: 'engine.png', width: 502, height: 502, cutout: true, text: 'Dynamic performance meets refined everyday driving.' },
  { title: 'Smart Technology', image: 'smart-technology.png', width: 1004, height: 1004, cutout: false, text: 'Intuitive connectivity and technology designed around the driver.' },
  { title: 'Advanced Safety', image: 'advanced-safety.png', width: 1004, height: 1004, cutout: false, text: 'Thoughtful safety features for greater confidence on every journey.' },
  { title: 'Premium Comfort', image: 'premium-comfort.png', width: 1004, height: 1004, cutout: false, text: 'A welcoming cabin and comfort for every journey.' },
];
const views = [
  'Front three-quarter view',
  'Side profile',
  'Alternate front view',
];
const shades = [
  { title: 'Green-white', imagePrefix: 'green-white', value: '#a9c9c8' },
  { title: 'White', imagePrefix: 'white', value: '#ffffff' },
  { title: 'Black', imagePrefix: 'black', value: '#161718' },
  { title: 'Red', imagePrefix: 'red', value: '#aa1529' },
  { title: 'Blue', imagePrefix: 'blue', value: '#124a86' },
  { title: 'Steel-grey', imagePrefix: 'steel-grey', value: '#686e73' },
];
const contactHref = 'tel:1800123090909';
const testDriveSlots = [
  '10:00 AM – 11:00 AM',
  '11:00 AM – 12:00 PM',
  '12:00 PM – 1:00 PM',
  '1:00 PM – 2:00 PM',
  '2:00 PM – 3:00 PM',
  '3:00 PM – 4:00 PM',
  '4:00 PM – 5:00 PM',
];
const bookingDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function Arrow({ left = false }: { left?: boolean }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={left ? { transform: 'rotate(180deg)' } : undefined}><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

const photos = [
  { src: 'ga-1.png', label: 'Exterior', alt: 'Škoda Slavia parked on a city street', fit: 'cover' },
  { src: 'ga-2.png', label: 'Interior', alt: 'Škoda Slavia front seats and cabin', fit: 'cover' },
  { src: 'ga-3.png', label: 'Boot', alt: 'Škoda Slavia boot space', fit: 'cover' },
  { src: 'ga-4.png', label: 'Dashboard', alt: 'Škoda Slavia dashboard with digital cockpit and infotainment', fit: 'cover' },
];

// Set to false if the dealer does not offer home test drives.
const OFFERS_HOME_TEST_DRIVE = true;
const trustPoints = ['Authorised dealer', '5-Star safety', ...(OFFERS_HOME_TEST_DRIVE ? ['Home test drive in Raipur'] : [])];

export default function SlaviaLanding() {
  const router = useRouter();
  const [reason, setReason] = useState(1);
  const [view, setView] = useState({ index: 0, direction: 0 });
  const [shade, setShade] = useState(0);
  const [photo, setPhoto] = useState(0);
  const changePhoto = (d: number) => setPhoto(i => (i + d + photos.length) % photos.length);
  const [testDriveOpen, setTestDriveOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const openTestDrive = () => {
    lastFocus.current = document.activeElement as HTMLElement;
    setSubmitError('');
    setTestDriveOpen(true);
  };
  const closeModal = () => { dialog.current?.close(); setTestDriveOpen(false); lastFocus.current?.focus(); };
  useEffect(() => {
    if (testDriveOpen && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [testDriveOpen]);
  useEffect(() => {
    const content = main.current;
    if (!content || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-revealed', 'true');
        observer.unobserve(entry.target);
      }
    });
    content.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError('');

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries()) as Record<string, FormDataEntryValue | boolean>;
    payload.offers = data.get('offers') === 'on';

    try {
      const response = await fetch('/api/test-drive', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({})) as { message?: string; detail?: string; error?: string };
      if (!response.ok) throw new Error(result.message || result.detail || result.error || 'Unable to send your request.');
      dialog.current?.close();
      router.push('/thank-you');
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Unable to send your request. Please try again.');
      setIsSubmitting(false);
    }
  };
  const changeView = (direction: -1 | 1) => setView(({ index }) => ({
    index: (index + direction + views.length) % views.length,
    direction,
  }));
  const activeView = views[view.index];
  const activeShade = shades[shade];
  const galleryImage = `/images/${activeShade.imagePrefix}-${view.index + 1}.png`;
  const activeReason = reasons[reason];
  const actions = (extra = '') => <><div className={`flex flex-wrap items-center gap-4 ${extra}`}><button className="pill pill-primary" onClick={openTestDrive}>Book a Test Drive</button><a className="pill pill-dark" href={contactHref}>Contact</a></div><ul className={`trust-strip${extra.includes('justify-center') ? ' justify-center' : ''}`} aria-label="Why book with us">{trustPoints.map(point => <li key={point}>{point}</li>)}</ul></>;

  return (
    <>
      <header className="site-header shell flex items-center justify-between gap-4">
        <a className="brand flex items-center gap-5" href="#home" aria-label="Škoda Slavia home"><span className="wordmark">ŠKODA</span><span className="brand-divider"/><span className="model">Škoda Slavia</span></a>
        <button className="pill pill-primary" onClick={openTestDrive}>Book a Test Drive</button>
      </header>
      <main id="home" ref={main}>
        <section className="hero shell relative" aria-labelledby="hero-title">
          <div className="hero-rectangle" aria-hidden="true"><span>Elegance meets exhilaration.</span></div>
          <div className="hero-copy"><h1 id="hero-title"><span className="hero-display" aria-hidden="true">THE NEW<br/>ŠKODA SLAVIA.</span><span className="hero-subline">Škoda Slavia in Raipur: Book Your Test Drive Today</span></h1>{actions('hero-actions')}</div>
          <p className="hero-price">Starting from<br/><strong>₹9.99 Lakh.</strong></p>
          <div className="hero-car"><Image src="/images/slavia-side.png" alt="Škoda Slavia in side profile" width={792} height={319} priority className="car-image" /></div>
          <div className="hero-reflection" aria-hidden="true"><Image src="/images/slavia-side.png" alt="" width={792} height={319}/></div>
          <div className="stats grid grid-cols-2 sm:grid-cols-4" aria-label="Vehicle highlights" data-reveal="card">
            {[['150 PS','Max Power'], ['5-Star','Safety Rating'], ['360°','Area View Camera'], ['1.5L','TSI Engine']].map(([value,label]) => <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
        </section>

        <section className="overview relative" id="overview" aria-labelledby="overview-title">
          <div className="overview-shape" aria-hidden="true"/>
          <div className="overview-grid">
            <div className="overview-copy" data-reveal="text"><h2 id="overview-title">CAR OVERVIEW &amp; PRICING.</h2><p className="body-copy">Discover a premium sedan that combines distinctive European styling, powerful performance, intelligent technology and exceptional comfort.</p><p className="eyebrow">STARTING FROM</p><p className="price">₹9.99 Lakh.</p>{actions()}</div>
            <div className="overview-car"><Image src="/images/slavia-front.png" alt="Front three-quarter view of the Škoda Slavia" width={660} height={330} className="car-image"/></div>
          </div>
        </section>

        <section className="reasons relative" id="features" aria-labelledby="reasons-title">
          <div className="reason-band" aria-hidden="true"/>
          <div className="shell reason-grid">
            <div className={`reason-visual ${!activeReason.cutout ? 'reason-photo' : ''}`} key={activeReason.image}><Image src={`/images/${activeReason.image}`} alt={activeReason.title} width={activeReason.width} height={activeReason.height} className="reason-img"/></div>
            <div className="reason-copy" data-reveal="text"><h2 id="reasons-title">FIVE REASONS. ONE<br className="desktop-br"/> EXCEPTIONAL SEDAN.</h2><p className="body-copy">European craftsmanship meets everyday excellence.</p><button className="pill pill-primary" onClick={openTestDrive}>Book a Test Drive</button></div>
            <div className="reason-menu" aria-label="Reasons to discover the Slavia">{reasons.map((item,index) => <button key={item.title} type="button" aria-pressed={reason===index} onClick={() => setReason(index)} className={reason===index ? 'reason-option active' : 'reason-option'}><span>{String(index+1).padStart(2,'0')} _</span> {item.title}</button>)}</div>
            <p className="reason-caption" aria-live="polite">{activeReason.text}</p>
          </div>
        </section>

        <section className="gallery" id="gallery" aria-labelledby="gallery-title" data-reveal="gallery">
          <div className="shell gallery-grid">
            <div className="gallery-heading">
              <h2 id="gallery-title">DISCOVER THE ŠKODA SLAVIA.</h2>
              <p className="eyebrow">EXTERIOR</p>
            </div>
            <div className="swatches" role="group" aria-label="Exterior colors">
              {shades.map((item, index) => (
                <button className="swatch" key={item.title} aria-label={`${item.title} color preview`} aria-pressed={shade === index} title={item.title} onClick={() => setShade(index)}>
                  <span style={{ backgroundColor: item.value }} />
                </button>
              ))}
            </div>
            <div className="gallery-arrows" role="group" aria-label="Exterior views">
              <button className="arrow-button" aria-label="Previous exterior view" onClick={() => changeView(-1)}><Arrow left /></button>
              <button className="arrow-button arrow-filled" aria-label="Next exterior view" onClick={() => changeView(1)}><Arrow /></button>
            </div>
            <div className="gallery-car" key={view.index} data-direction={view.direction}>
              <Image src={galleryImage} alt={`${activeShade.title} Škoda Slavia, ${activeView.toLowerCase()}`} width={861} height={361} className="object-contain" />
            </div>
            <p className="sr-only" aria-live="polite">{activeShade.title}. {activeView}.</p>
            <dl className="gallery-specs">
              {[[ '150 PS', 'Max Power' ], [ '250 Nm', 'Max Torque' ], [ '7-Speed DSG', 'Transmission' ]].map(([value, label]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="photo-gallery" id="photos" aria-labelledby="photos-title">
          <div className="shell">
            <h2 id="photos-title">ŠKODA SLAVIA GALLERY.</h2>
            <div className="photo-stage" aria-roledescription="carousel">
              <div className="photo-track" style={{ transform: `translateX(-${photo * 100}%)` }}>
                {photos.map((item, i) => <figure key={item.src} className={`photo-slide fit-${item.fit}`} aria-hidden={i !== photo} aria-label={`${i + 1} of ${photos.length}`}>
                  <Image src={`/images/${item.src}`} alt={item.alt} fill sizes="(max-width: 1000px) 90vw, 1280px" />
                  <figcaption>{item.label}</figcaption>
                </figure>)}
              </div>
              <button className="arrow-button photo-arrow prev" aria-label="Previous photo" onClick={() => changePhoto(-1)}><Arrow left /></button>
              <button className="arrow-button arrow-filled photo-arrow next" aria-label="Next photo" onClick={() => changePhoto(1)}><Arrow /></button>
            </div>
            <div className="photo-progress" role="tablist" aria-label="Choose photo">
              {photos.map((item, i) => <button key={item.src} role="tab" aria-selected={i === photo} aria-label={item.label} className={i === photo ? 'active' : ''} onClick={() => setPhoto(i)} />)}
            </div>
          </div>
        </section>

        <section className="experience shell text-center" aria-labelledby="experience-title" data-reveal="text">
          <h2 id="experience-title">DISCOVER THE SLAVIA EXPERIENCE.</h2>
          <p className="body-copy mx-auto">Explore the perfect blend of European design, advanced technology, premium comfort and dynamic performance.</p>
          <div className="feature-grid">
            {features.map(({ image, title }) => (
              <article className="feature-card" key={image} data-reveal="card">
                <Image src={`/images/${image}`} alt="" fill className="object-cover" />
                <h3>{title}</h3>
              </article>
            ))}
          </div>
          {actions('justify-center')}
        </section>
      </main>
      <footer className="footer"><div className="shell flex flex-wrap items-center justify-between gap-4"><p>© 2026 Škoda Auto India · All Rights Reserved</p><nav aria-label="Footer navigation" className="flex flex-wrap gap-5"><a href="#overview">Overview</a><a href="#features">Features</a><a href="#gallery">Colours</a><a href="#photos">Gallery</a><a href={contactHref}>Contact</a></nav></div></footer>
      <dialog
        ref={dialog}
        className="enquiry-dialog test-drive-dialog"
        onCancel={(event) => { event.preventDefault(); closeModal(); }}
        onClick={(event) => { if (event.target === event.currentTarget) closeModal(); }}
        aria-labelledby="dialog-title"
      >
        <div className="dialog-content">
          <button className="dialog-close" type="button" onClick={closeModal} aria-label="Close dialog">×</button>
          {testDriveOpen ? (
            <form className="test-drive-form" onSubmit={submit}>
              <h2 id="dialog-title">Book a Test Drive</h2>
              <p className="body-copy">Get behind the wheel of the Škoda Slavia.</p>
              <div className="test-drive-fields">
                <label className="test-drive-field col-span-full">
                  <span className="sr-only">Full name</span>
                  <input name="name" autoComplete="name" placeholder="Full name" required />
                </label>
                <div className="test-drive-field">
                  <label className="sr-only" htmlFor="test-drive-city">City</label>
                  <input id="test-drive-city" name="city" value="Raipur" readOnly />
                </div>
                <div className="test-drive-field">
                  <label className="sr-only" htmlFor="test-drive-dealer">Dealer</label>
                  <select id="test-drive-dealer" name="dealer" defaultValue="" required>
                    <option value="" disabled>Dealer</option>
                    <option>Speed Škoda, Tatibandh</option>
                    <option>KNS Škoda, Mowa</option>
                  </select>
                </div>
                <label className="test-drive-field">
                  <span className="sr-only">Email address</span>
                  <input name="email" type="email" autoComplete="email" placeholder="Email address" required />
                </label>
                <label className="test-drive-field">
                  <span className="sr-only">Mobile number</span>
                  <input name="phone" type="tel" autoComplete="tel" placeholder="Mobile number" required />
                </label>
                <div className="test-drive-field">
                  <label htmlFor="test-drive-date">Preferred date</label>
                  <input id="test-drive-date" name="date" type="date" min={bookingDate.format(new Date())} required />
                </div>
                <div className="test-drive-field">
                  <label htmlFor="test-drive-slot">Preferred time slot (IST)</label>
                  <select id="test-drive-slot" name="timeSlot" defaultValue="" required>
                    <option value="" disabled>Select time slot</option>
                    {testDriveSlots.map((slot) => <option key={slot}>{slot}</option>)}
                  </select>
                </div>
              </div>
              <label className="test-drive-consent">
                <input name="offers" type="checkbox" />
                <span>I’d like to hear about Škoda offers.</span>
              </label>
              <label className="test-drive-honeypot" aria-hidden="true">
                Website<input name="website" type="text" tabIndex={-1} autoComplete="off" />
              </label>
              {submitError && <p className="test-drive-error" role="alert">{submitError}</p>}
              <div className="test-drive-actions">
                <button className="pill pill-primary test-drive-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending request...' : <>Book a Test Drive <Arrow /></>}</button>
                <p className="body-copy">We&apos;ll use your details only to arrange your test drive.</p>
              </div>
            </form>
          ) : null}
        </div>
      </dialog>
    </>
  );
}
