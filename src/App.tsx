import { Helmet } from 'react-helmet-async';
import { ArrowDownRight, ArrowUpRight, AtSign, MapPin, Menu, Phone, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { contactCards, features, products } from './data/site';

const heroImage = 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=2000&q=88';
const aboutImage = 'https://images.unsplash.com/photo-1502744688674-c619d1586c9e?auto=format&fit=crop&w=1400&q=85';
const detailImage = 'https://images.unsplash.com/photo-1529422643029-d4585747aaf2?auto=format&fit=crop&w=1400&q=85';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScroll.current;
      if (y < 80) setNavHidden(false);
      else if (Math.abs(delta) > 7) setNavHidden(delta > 0 && !menuOpen);
      lastScroll.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <Helmet>
        <title>VANTA — Custom Bicycle Atelier · Berlin</title>
        <meta name="description" content="A fictional premium custom bicycle atelier in Berlin. Tailored builds, frame restoration and precision fitting." />
        <meta property="og:title" content="VANTA — Custom Bicycle Atelier · Berlin" />
        <meta property="og:description" content="Bicycles built around the rider. Designed and assembled in Berlin." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={heroImage} />
      </Helmet>

      <header className={`nav-shell ${navHidden ? 'nav-shell--hidden' : ''}`}>
        <nav className="nav island" aria-label="Primary navigation">
          <a href="#top" className="brand" aria-label="VANTA home"><span>VANTA</span><small>BERLIN</small></a>
          <div className="nav-links">
            <a href="#story">Story</a>
            <a href="#craft">Craft</a>
            <a href="#products">Bikes</a>
            <a href="#location">Location</a>
          </div>
          <a className="nav-cta" href="#contact">Visit the atelier <ArrowUpRight size={16} /></a>
          <button className="menu-button" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`} aria-hidden={!menuOpen}>
        <a href="#story" onClick={() => setMenuOpen(false)}>Story</a>
        <a href="#craft" onClick={() => setMenuOpen(false)}>Craft</a>
        <a href="#products" onClick={() => setMenuOpen(false)}>Bikes</a>
        <a href="#location" onClick={() => setMenuOpen(false)}>Location</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </div>

      <main id="top">
        <section className="hero section-dark">
          <div className="hero-image" style={{ backgroundImage: `url(${heroImage})` }} aria-label="Custom bicycle in an urban setting" role="img" />
          <div className="hero-overlay" />
          <div className="hero-content page-pad">
            <div className="eyebrow light">Custom bicycle atelier · Berlin</div>
            <h1>Built around<br />the <em>rider.</em></h1>
            <p>Personal bicycles for people who notice the difference between assembled and considered.</p>
            <a className="button button--light" href="#craft">Discover our craft <ArrowDownRight size={18} /></a>
          </div>
          <div className="hero-index page-pad"><span>52.5200° N</span><span>13.4050° E</span><span>BER / 01</span></div>
        </section>

        <section id="story" className="story section-light page-pad">
          <div className="section-kicker"><span>01</span><span>Our story</span></div>
          <div className="story-grid">
            <div className="story-copy">
              <h2>Not another<br />bike shop.</h2>
              <p className="lead">VANTA is a small Berlin atelier for bicycles with a point of view.</p>
              <div className="story-manifesto">
                <p>We combine <strong>fit, mechanics and visual restraint</strong> to build machines that feel inevitable.</p>
                <div className="manifesto-points" aria-label="VANTA riding principles">
                  <div className="principle"><span>01</span><strong>Comfortable<br />in traffic</strong></div>
                  <div className="principle"><span>02</span><strong>Composed<br />at speed</strong></div>
                  <div className="principle"><span>03</span><strong>Personal without<br />shouting</strong></div>
                </div>
              </div>
              <p className="story-closing"><span>Every project begins</span> with a conversation, <em>not a catalogue.</em></p>
            </div>
            <figure className="story-visual">
              <img src={aboutImage} alt="Bicycle frame detail in a workshop" loading="lazy" />
              <figcaption><span>VANTA / BERLIN</span><span>Independent workshop</span></figcaption>
            </figure>
          </div>
        </section>

        <section id="craft" className="craft section-sand page-pad">
          <div className="section-kicker"><span>02</span><span>What we do</span></div>
          <div className="craft-heading">
            <h2>One workshop.<br />Four disciplines.</h2>
            <p>From first measurements to the final torque check, the same small team follows the build all the way through.</p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, number, title, description }) => (
              <article className="feature-card" key={number}>
                <div className="feature-top"><span>{number}</span><Icon size={26} strokeWidth={1.5} /></div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="products" className="products section-light page-pad">
          <div className="section-kicker"><span>03</span><span>Selected builds</span></div>
          <div className="products-heading">
            <div>
              <span className="micro-label">Three directions. No off-the-shelf thinking.</span>
              <h2>Built as objects.<br />Ridden as <em>yours.</em></h2>
            </div>
            <p>These fictional reference builds show how VANTA balances proportion, purpose and component language. Every real commission would still begin from the rider.</p>
          </div>
          <div className="product-grid">
            {products.map((product, index) => (
              <article className="product-card" key={product.name}>
                <div className="product-image-wrap">
                  <img src={product.image} alt={`${product.name} custom bicycle`} loading="lazy" />
                  <span className="product-index">0{index + 1}</span>
                </div>
                <div className="product-info">
                  <div className="product-title-row"><h3>{product.name}</h3><strong>{product.price}</strong></div>
                  <p>{product.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="statement section-dark">
          <div className="statement-image"><img src={detailImage} alt="Close view of a premium bicycle drivetrain" loading="lazy" /></div>
          <div className="statement-copy page-pad">
            <span className="quote-mark">“</span>
            <blockquote>The best custom bike doesn’t look custom. It just looks <em>right.</em></blockquote>
            <p>Our approach is quiet: fewer decisions, made better.</p>
          </div>
        </section>

        <section id="location" className="location section-light page-pad">
          <div className="section-kicker"><span>04</span><span>Our location</span></div>
          <div className="location-grid">
            <div className="location-copy">
              <h2>Find us in<br />Kreuzberg.</h2>
              <div className="address-line"><MapPin size={20} /><div><strong>VANTA Atelier</strong><br />Oranienstraße 48<br />10969 Berlin, Germany</div></div>
              <div className="hours"><span>Tue — Fri</span><strong>10:00 — 19:00</strong><span>Saturday</span><strong>10:00 — 16:00</strong></div>
              <a className="text-link" href="https://maps.google.com/?q=Oranienstraße+48+Berlin" target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={16} /></a>
            </div>
            <div className="map-card" aria-label="Stylized location map of Berlin">
              <div className="map-grid-lines" />
              <div className="map-water" />
              <div className="map-pin"><span>V</span></div>
              <div className="map-label map-label--a">KREUZBERG</div>
              <div className="map-label map-label--b">SPREE</div>
              <div className="map-label map-label--c">MITTE</div>
              <span className="map-coords">52.5032 N<br/>13.4135 E</span>
            </div>
          </div>
        </section>

        <section id="contact" className="contact section-dark page-pad">
          <div className="section-kicker light"><span>05</span><span>Contact</span></div>
          <div className="contact-heading"><h2>Start with a<br /><em>conversation.</em></h2><p>Tell us how you ride, what you already own, and what you wish felt better. We’ll take it from there.</p></div>
          <div className="contact-grid">
            {contactCards.map((card) => (
              <a href={card.href} className="contact-card" key={card.label} target={card.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <span>{card.label}</span><strong>{card.value}</strong><ArrowUpRight size={22} />
              </a>
            ))}
          </div>
        </section>

        <section className="welcome section-coral page-pad">
          <span className="micro">Appointments encouraged · Walk-ins welcome</span>
          <h2>Come by.<br />Bring your <em>bike.</em></h2>
          <a href="#contact" className="circle-link" aria-label="Contact VANTA"><ArrowDownRight size={30} /></a>
        </section>
      </main>

      <footer className="footer section-dark page-pad">
        <div className="footer-brand"><span>VANTA</span><small>Custom Bicycle Atelier</small></div>
        <div className="footer-meta">
          <div><span>Berlin, Germany</span><span>Demo project · Fictional business</span></div>
          <div><a href="https://instagram.com/" target="_blank" rel="noreferrer"><AtSign size={17}/> Instagram</a><a href="tel:+49305550148"><Phone size={17}/> +49 30 555 0148</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 VANTA Atelier</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </>
  );
}

export default App;
