'use client';

import Image from 'next/image';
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
  { title: 'Front three-quarter view', image: 'slavia-gallery.png', width: 2400, height: 1027 },
  { title: 'Side profile', image: 'slavia-side.png', width: 792, height: 319 },
  { title: 'Alternate front view', image: 'slavia-front.png', width: 660, height: 330 },
];
const shades = [
  { title: 'Ice blue', value: '#d9eef4', filter: 'none' },
  { title: 'Blue', value: '#294d9b', filter: 'hue-rotate(38deg) saturate(1.8)' },
  { title: 'Copper', value: '#a95b4e', filter: 'hue-rotate(175deg) saturate(1.6)' },
  { title: 'Grey', value: '#909090', filter: 'grayscale(1)' },
  { title: 'Dark', value: '#161718', filter: 'grayscale(1) brightness(.67)' },
  { title: 'Pale blue', value: '#cce8eb', filter: 'saturate(.65) brightness(1.08)' },
];
type ModalKind = 'test-drive' | 'contact';

function Arrow({ left = false }: { left?: boolean }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={left ? { transform: 'rotate(180deg)' } : undefined}><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function SlaviaLanding() {
  const [reason, setReason] = useState(1);
  const [view, setView] = useState({ index: 0, direction: 0 });
  const [shade, setShade] = useState(0);
  const [modal, setModal] = useState<ModalKind | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const openModal = (kind: ModalKind) => { lastFocus.current = document.activeElement as HTMLElement; setSubmitted(false); setModal(kind); };
  const closeModal = () => { dialog.current?.close(); setModal(null); lastFocus.current?.focus(); };
  useEffect(() => {
    if (modal && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [modal]);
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
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSubmitted(true); };
  const changeView = (direction: -1 | 1) => setView(({ index }) => ({
    index: (index + direction + views.length) % views.length,
    direction,
  }));
  const activeView = views[view.index];
  const activeReason = reasons[reason];
  const actions = (extra = '') => <div className={`flex flex-wrap items-center gap-4 ${extra}`}><button className="pill pill-primary" onClick={() => openModal('test-drive')}>Book a Test Drive</button><button className="pill pill-dark" onClick={() => openModal('contact')}>Contact</button></div>;

  return (
    <>
      <header className="site-header shell flex items-center justify-between gap-4">
        <a className="brand flex items-center gap-5" href="#home" aria-label="Škoda Slavia home"><span className="wordmark">ŠKODA</span><span className="brand-divider"/><span className="model">Škoda Slavia</span></a>
        <button className="pill pill-primary" onClick={() => openModal('test-drive')}>Book a Test Drive</button>
      </header>
      <main id="home" ref={main}>
        <section className="hero shell relative" aria-labelledby="hero-title">
          <div className="hero-rectangle" aria-hidden="true"><span>Elegance meets exhilaration.</span></div>
          <div className="hero-copy"><h1 id="hero-title">THE NEW<br/>ŠKODA SLAVIA.</h1>{actions('hero-actions')}</div>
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
            <div className="reason-copy" data-reveal="text"><h2 id="reasons-title">FIVE REASONS. ONE<br className="desktop-br"/> EXCEPTIONAL SEDAN.</h2><p className="body-copy">European craftsmanship meets everyday excellence.</p><button className="pill pill-primary" onClick={() => openModal('test-drive')}>Book a Test Drive</button></div>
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
            <div className="swatches" role="group" aria-label="Illustrative color previews">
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
            <div className="gallery-car" key={activeView.image} data-direction={view.direction}>
              <Image src={`/images/${activeView.image}`} alt={activeView.title} width={activeView.width} height={activeView.height} style={{ filter: shades[shade].filter }} className="object-contain" />
            </div>
            <p className="sr-only" aria-live="polite">{activeView.title}; {shades[shade].title} illustrative preview</p>
            <dl className="gallery-specs">
              {[[ '150 PS', 'Max Power' ], [ '250 Nm', 'Max Torque' ], [ '7-Speed DSG', 'Transmission' ]].map(([value, label]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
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
      <footer className="footer"><div className="shell flex flex-wrap items-center justify-between gap-4"><p>© 2026 Škoda Auto India · Concept landing page</p><nav aria-label="Footer navigation" className="flex flex-wrap gap-5"><a href="#overview">Overview</a><a href="#features">Features</a><a href="#gallery">Gallery</a><button onClick={() => openModal('contact')}>Contact</button></nav></div></footer>
      <dialog
        ref={dialog}
        className={modal === 'test-drive' ? 'enquiry-dialog test-drive-dialog' : 'enquiry-dialog'}
        onCancel={(event) => { event.preventDefault(); closeModal(); }}
        onClick={(event) => { if (event.target === event.currentTarget) closeModal(); }}
        aria-labelledby="dialog-title"
      >
        <div className="dialog-content">
          <button className="dialog-close" type="button" onClick={closeModal} aria-label="Close dialog">×</button>
          <h2 id="dialog-title">{modal === 'test-drive' ? 'Book a Test Drive' : 'Contact Us'}</h2>
          {submitted ? (
            <div className="mt-4">
              <p role="status">Demo form completed. No enquiry has been sent.</p>
              <button className="pill pill-primary mt-5" type="button" onClick={closeModal}>Close</button>
            </div>
          ) : modal === 'test-drive' ? (
            <form className="test-drive-form" onSubmit={submit}>
              <p className="body-copy">Get behind the wheel of the Škoda Slavia.</p>
              <div className="test-drive-fields">
                <label className="test-drive-field">
                  <span className="sr-only">Full name</span>
                  <input name="name" autoComplete="name" placeholder="Full name" required />
                </label>
                <label className="test-drive-field">
                  <span className="sr-only">Email address</span>
                  <input name="email" type="email" autoComplete="email" placeholder="Email address" required />
                </label>
                <label className="test-drive-field">
                  <span className="sr-only">Mobile number</span>
                  <input name="phone" type="tel" autoComplete="tel" placeholder="Mobile number" required />
                </label>
                <label className="test-drive-field">
                  <span className="sr-only">Preferred city</span>
                  <select name="city" defaultValue="" required>
                    <option value="" disabled>Preferred city</option>
                    {['Bengaluru', 'Chennai', 'Delhi', 'Hyderabad', 'Mumbai', 'Pune', 'Other city'].map((city) => (
                      <option key={city}>{city}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="test-drive-consent">
                <input name="offers" type="checkbox" />
                <span>I’d like to hear about Škoda offers.</span>
              </label>
              <div className="test-drive-actions">
                <button className="test-drive-submit" type="submit">Book a Test Drive <Arrow /></button>
                <p className="body-copy">Demo form. Your details stay on this page.</p>
              </div>
            </form>
          ) : (
            <form onSubmit={submit} className="grid gap-4 mt-5">
              <p className="body-copy">Preview form only — no information is transmitted or saved.</p>
              <label>Name<input name="name" required placeholder="Your name" autoComplete="name" /></label>
              <label>Email<input name="email" type="email" required placeholder="Your email" autoComplete="email" /></label>
              <label>Message<textarea name="message" rows={3} required placeholder="How can we help?" /></label>
              <button className="pill pill-primary" type="submit">Submit demo</button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
