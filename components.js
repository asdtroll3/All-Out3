/* ══════════════════════════════════════════════════════
   ALL-OUT — SHARED REACT COMPONENTS (REDESIGNED)
   Requires: React, ReactDOM, data.js loaded first.
   Variables are assigned to window.* for cross-file access.
══════════════════════════════════════════════════════ */

var { useState, useEffect, useRef, useCallback } = React;

/* ── SVG ICON LIBRARY ───────────────────────────────── */
const Icons = {
  logo: (
    <svg viewBox="0 0 20 20" fill="none" width="20" height="20">
      <path d="M2 16L7 7l3.5 5 2.5-3.5L18 16H2Z" fill="white" opacity=".92"/>
      <path d="M11 4l-2 4h3.5l-2 4" stroke="#b8f040" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  logoFooter: (
    <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
      <path d="M2 16L7 7l3.5 5 2.5-3.5L18 16H2Z" fill="white" opacity=".85"/>
      <path d="M11 4l-2 4h3.5l-2 4" stroke="#b8f040" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  pin: (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M8 1.5A4.5 4.5 0 0 1 12.5 6c0 3.5-4.5 8.5-4.5 8.5S3.5 9.5 3.5 6A4.5 4.5 0 0 1 8 1.5Z" stroke="currentColor" strokeWidth="1.3"/>
      <circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.3"/>
    </svg>
  ),
  cal: (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M2 7h12M5 1v4M11 1v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  mountain: (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M2 13L5 3l3 5 2-3 4 8H2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  ),
  arrow: (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  arrowRight: (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
      <path d="M5 8h7M9 5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  clock: (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M8 5v3.5l2.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  ),
  close: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  google: (
    <svg width="18" height="18" viewBox="0 0 18 18">
      <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"/>
      <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z"/>
      <path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 0 1 0-3.04V5.41H1.83a8 8 0 0 0 0 7.18l2.67-2.07z"/>
      <path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.4L4.5 7.49a4.77 4.77 0 0 1 4.48-3.3z"/>
    </svg>
  ),
  /* Event-type icons */
  run: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M13 4L4 14h8l-1 6 9-10h-8l1-6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
  hike: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 17L8 8l4 7 3-5 6 7H3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
  gear: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  users: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  moon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

function getEventIcon(type) {
  const map = { hike: Icons.hike, gear: Icons.gear, users: Icons.users, moon: Icons.moon };
  return map[type] || Icons.run;
}


/* ── SHARED HOOKS ───────────────────────────────────── */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });
}

function useScrolled(threshold = 50) {
  const [scrolled, setScrolled] = useState(window.scrollY > threshold);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [threshold]);
  return scrolled;
}

/* Lock body scroll when drawer is open */
function useLockScroll(locked) {
  useEffect(() => {
    if (locked) {
      const scrollY = window.scrollY;
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
    } else {
      const scrollY = document.body.style.top;
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      if (scrollY) window.scrollTo(0, -parseInt(scrollY));
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
    };
  }, [locked]);
}


/* ── NAV ────────────────────────────────────────────── */
function Nav({ transparent = false, activePage = '' }) {
  const scrolled = useScrolled(50);
  const [open, setOpen] = useState(false);
  useLockScroll(open);

  const isGlass = !transparent || scrolled;
  const navClass = `nav ${isGlass ? 'nav--glass' : 'nav--transparent'}`;

  const links = [
    { label: 'Home',   href: 'index.html'  },
    { label: 'Races',  href: 'races.html'  },
    { label: 'Events', href: 'events.html' },
    { label: 'Map',    href: 'map.html'    },
  ];

  /* Close on Escape */
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <nav className={navClass}>
        <div className="nav-inner">
          {/* Brand */}
          <a href="index.html" className="nav-brand">
            <div className="nav-logo">{Icons.logo}</div>
            <span className="nav-brand-name">All-Out</span>
          </a>

          {/* Center links */}
          <ul className="nav-links">
            {links.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`nav-link ${activePage === l.label ? 'nav-link--active' : ''}`}
                >{l.label}</a>
              </li>
            ))}
          </ul>

          {/* Login */}
          <div className="nav-actions">
            <a href="login.html" className="btn-nav-login">Log in</a>
          </div>

          {/* Hamburger */}
          <button
            className={`hamburger ${open ? 'open' : ''}`}
            onClick={() => setOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span/><span/><span/>
          </button>
        </div>
      </nav>

      {/* Backdrop */}
      <div
        className={`mobile-drawer-backdrop ${open ? 'open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* Slide-in drawer */}
      <div
        className={`mobile-drawer ${open ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="mobile-drawer-header">
          <div className="mobile-drawer-brand">
            <div className="mobile-drawer-logo">{Icons.logo}</div>
            <span className="mobile-drawer-logo-name">All-Out</span>
          </div>
          <button
            className="mobile-drawer-close"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            {Icons.close}
          </button>
        </div>

        <nav className="mobile-drawer-nav">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={activePage === l.label ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {l.label}
              <span className="nav-chevron">{Icons.arrowRight}</span>
            </a>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <a href="login.html" className="drawer-login" onClick={() => setOpen(false)}>
            Log in to All-Out
          </a>
        </div>
      </div>
    </>
  );
}


/* ── FOOTER ─────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <a href="index.html" className="footer-brand">
          <div className="footer-logo">{Icons.logoFooter}</div>
          <span className="footer-name">All-Out</span>
        </a>
        <span className="footer-copy">© 2025 All-Out Inc. All rights reserved.</span>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>
          <a href="#">Instagram</a>
        </div>
      </div>
    </footer>
  );
}


/* ── RACE CARD ──────────────────────────────────────── */
function RaceCard({ race: r, delay = 0 }) {
  const diff = r.difficulty.toLowerCase();
  return (
    <div className={`race-card reveal reveal-d${delay + 1}`}>
      <div className="race-img-wrap">
        <img className="race-img" src={r.img} alt={r.name} loading="lazy"/>
        <span className={`race-badge badge-${diff}`}>{r.difficulty}</span>
      </div>
      <div className="race-body">
        <div className="race-name">{r.name}</div>
        <div className="race-meta">
          <div className="meta-row"><span className="meta-icon">{Icons.pin}</span>{r.location}</div>
          <div className="meta-row"><span className="meta-icon">{Icons.cal}</span>{r.date}</div>
          <div className="meta-row"><span className="meta-icon">{Icons.mountain}</span>{r.distance} · {r.elevation}</div>
        </div>
        <div className="race-footer">
          <span className="race-price">{r.price}</span>
          <button className="btn-register">Register</button>
        </div>
      </div>
    </div>
  );
}


/* ── EVENT CARD ─────────────────────────────────────── */
function EventCard({ event: ev, delay = 0 }) {
  return (
    <div className={`event-card reveal reveal-d${delay + 1}`}>
      <div className="event-icon">{getEventIcon(ev.icon)}</div>
      <div>
        <div className="event-type">{ev.type}</div>
        <div className="event-name">{ev.name}</div>
        <div className="event-desc">{ev.desc}</div>
      </div>
      <div className="event-meta">
        <div className="meta-row">
          <span className="meta-icon" style={{color:'var(--green)'}}>{Icons.cal}</span>
          <span style={{fontSize:12.5,color:'var(--mid)'}}>{ev.date}</span>
        </div>
        <div className="meta-row">
          <span className="meta-icon" style={{color:'var(--green)'}}>{Icons.pin}</span>
          <span style={{fontSize:12.5,color:'var(--mid)'}}>{ev.location}</span>
        </div>
        <div className="meta-row">
          <span className="meta-icon" style={{color:'var(--green)'}}>{Icons.clock}</span>
          <span style={{fontSize:12.5,color:'var(--mid)'}}>{ev.info}</span>
        </div>
      </div>
      <button className="event-join">Join now {Icons.arrow}</button>
    </div>
  );
}


/* ── MAP VIEW ───────────────────────────────────────── */
function MapView({ markers = [], center = [8.5, 46.8], zoom = 4, height = '480px', style = {} }) {
  const containerRef = useRef(null);
  const mapRef       = useRef(null);
  const isPlaceholder = MAPTILER_API_KEY === 'YOUR_MAPTILER_API_KEY';

  useEffect(() => {
    if (isPlaceholder) return;
    let map;
    const timer = setTimeout(() => {
      if (!containerRef.current || mapRef.current) return;
      try {
        const sdk = window.maptilersdk;
        if (!sdk) return;
        sdk.config.apiKey = MAPTILER_API_KEY;
        map = new sdk.Map({
          container: containerRef.current,
          style: sdk.MapStyle.OUTDOOR,
          center, zoom,
          attributionControl: false,
          navigationControl: false,
        });
        mapRef.current = map;
        map.addControl(new sdk.NavigationControl({ showCompass: false }), 'bottom-right');
        map.on('load', () => {
          markers.forEach(m => {
            const popup = new sdk.Popup({ offset: 26, closeButton: true, maxWidth: '230px' })
              .setHTML(`
                <div style="font-family:'DM Sans',sans-serif">
                  <div style="font-weight:700;font-size:13px;color:#0a0a08;margin-bottom:3px">${m.name}</div>
                  <div style="font-size:12px;color:#6a6a65;margin-bottom:${m.date ? '4px' : '0'}">${m.location}</div>
                  ${m.date ? `<div style="font-size:11px;color:#0f5c33;font-weight:600">${m.date}</div>` : ''}
                  ${m.difficulty ? `<div style="margin-top:8px"><span style="background:rgba(15,92,51,.1);color:#0f5c33;font-size:10px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;padding:3px 9px;border-radius:10px">${m.difficulty}</span></div>` : ''}
                </div>
              `);
            new sdk.Marker({ color: m.color || '#0f5c33' })
              .setLngLat(m.coords)
              .setPopup(popup)
              .addTo(map);
          });
        });
      } catch (e) {
        console.warn('MapTiler init error:', e);
      }
    }, 80);
    return () => {
      clearTimeout(timer);
      if (mapRef.current) {
        try { mapRef.current.remove(); } catch (e) {}
        mapRef.current = null;
      }
    };
  }, []);

  if (isPlaceholder) {
    return (
      <div className="map-error" style={{ height, ...style }}>
        <div className="map-error-icon">🗺️</div>
        <div className="map-error-title">MapTiler API Key Required</div>
        <div style={{color:'#a8a8a0',fontSize:13,maxWidth:320,textAlign:'center',lineHeight:1.65}}>
          Open <strong>data.js</strong> and replace{' '}
          <span className="map-error-key">YOUR_MAPTILER_API_KEY</span>{' '}
          with your free key from <span style={{color:'#0f5c33',fontWeight:600}}>cloud.maptiler.com</span>
        </div>
      </div>
    );
  }

  return <div ref={containerRef} style={{ width: '100%', height, ...style }} />;
}


/* ── EXPORT TO WINDOW ───────────────────────────────── */
window.AllOut = {
  Icons,
  Nav,
  Footer,
  RaceCard,
  EventCard,
  MapView,
  useReveal,
  useScrolled,
  getEventIcon,
};
