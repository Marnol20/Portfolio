import { useEffect, useRef, useState } from 'react';
import './App.css';
import portrait from './assets/images/marnol-jay-tolo-suit.png';
import tuloclicksAdmin from './assets/images/tuloclicks-admin.jpg';
import tuloclicksOrganizer from './assets/images/tuloclicks-organizer.jpg';
import tuloclicksUser from './assets/images/tuloclicks-user.jpg';
import aquagasUserDashboard from './assets/images/aquagas-user-dashboard.png';
import aquagasAdminDashboard from './assets/images/aquagas-admin-dashboard.png';
import aquagasEsp32 from './assets/images/aquagas-esp32.jpg';
import aquagasSolenoid from './assets/images/aquagas-solenoid.jpg';
import aquagasPressureSensor from './assets/images/aquagas-pressure-sensor.jpg';
import aquagasGasSensor from './assets/images/aquagas-gas-sensor.jpg';
import ambagupHero from './assets/images/ambagup-hero.jpg';
import ambagupSignin from './assets/images/ambagup-signin.jpg';
import mlootLogin from './assets/images/mloot-login.jpg';
import mlootAdmin from './assets/images/mloot-admin.jpg';
import mlootCashier from './assets/images/mloot-cashier.jpg';
import propertyPartnerPreview from './assets/images/property-partner-preview.jpg';
import propertyPartnerAbout from './assets/images/property-partner-about.jpg';
import propertyPartnerDevelopment from './assets/images/property-partner-development.jpg';
import propertyPartnerAmenities from './assets/images/property-partner-amenities.jpg';
import propertyPartnerInquiry from './assets/images/property-partner-inquiry.png';
import safedegreesDashboard from './assets/images/safedegrees-dashboard.png';
import safedegreesMobile from './assets/images/safedegrees-mobile.jpg';
import safedegreesPrototype from './assets/images/safedegrees-prototype.jpg';
import safedegreesWiring from './assets/images/safedegrees-wiring.jpg';
import giftglowHero from './assets/images/giftglow-hero.jpg';
import giftglowCustomizer from './assets/images/giftglow-customizer.jpg';
import giftglowThemes from './assets/images/giftglow-themes.jpg';
import giftglowLiveTree from './assets/images/giftglow-live-tree.jpg';
import giftglowWishes from './assets/images/giftglow-wishes.jpg';
import giftglowInvite from './assets/images/giftglow-invite.jpg';
import cebuPlumbingEcommerce from './assets/images/cebuplumbing-ecommerce.jpg';
import cebuPlumbingProducts from './assets/images/cebuplumbing-products.jpg';
import cebuPlumbingAdmin from './assets/images/cebuplumbing-admin.png';
import CursorTrail from './components/CursorTrail';
import ScrollControls from './components/ScrollControls';
import SkillsSection from './components/SkillsSection';
import ProjectModal from './components/ProjectModal';

const projects = [
  {
    number: '01',
    title: 'AquaGas',
    description: 'AI-IoT Flutter mobile app for real-time biogas digester monitoring, leak alerts, valve safety interlocks, and waste-to-gas yield prediction in Lapu-Lapu City.',
    stack: ['Flutter', 'Dart', 'PostgreSQL', 'Supabase', 'ESP32 IoT', 'AI Prediction'],
    github: 'https://github.com/ZildjianFreudPino/aquagas-ai-iot',
    label: 'CAPSTONE / AI + IOT',
    featured: true,
    image: null,
    gallery: [
      { src: aquagasUserDashboard, label: 'User Dashboard' },
      { src: aquagasAdminDashboard, label: 'Admin Dashboard' },
    ],
    modalScreens: [
      { src: aquagasUserDashboard, label: 'User Dashboard' },
      { src: aquagasAdminDashboard, label: 'Admin Dashboard' },
      { src: aquagasEsp32, label: 'ESP32 IoT Controller' },
      { src: aquagasSolenoid, label: 'Solenoid Valve & Scrubber' },
      { src: aquagasPressureSensor, label: 'Pressure Sensor' },
      { src: aquagasGasSensor, label: 'Methane Gas Sensor' },
    ],
    caption: 'DASHBOARDS & IOT HARDWARE',
    highlights: [
      'Real-time methane purity, tank pressure, and temperature telemetry via ESP32',
      'Automated leak hazard alerts and remote 12V solenoid valve safety interlocks',
      'AI-powered waste-to-biogas yield prediction and co-digestion batch tracking',
      'Barangay LGU Admin Console with fleet overrides and collection scheduling',
    ],
  },
  {
    number: '02',
    title: 'AmbagUp',
    description: 'AI-powered Next.js group expense web app for Gemini receipt scanning, Taglish chat expense parsing, verified repayment tracking, and real-time barkada balance settlement.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Supabase', 'Gemini AI', 'Cloudflare'],
    github: 'https://github.com/VanquishVoid/AmbagUp',
    live: 'https://ambagup.devbased.workers.dev',
    label: 'COLLABORATIVE PROJECT / AI + FINTECH',
    image: ambagupHero,
    modalScreens: [
      { src: ambagupHero, label: 'Landing Page' },
      { src: ambagupSignin, label: 'Sign In Modal' },
    ],
    caption: 'PLATFORM PREVIEW',
    highlights: [
      'Gemini AI receipt scanning for automatic itemized expense capture',
      'Taglish chat expense parsing to log shared costs naturally',
      'Verified repayment tracking with clear proof-of-payment workflows',
      'Real-time barkada balance settlement deployed on Cloudflare Workers',
    ],
  },
  {
    number: '03',
    title: 'Cebu Plumbing',
    description: 'Full-stack React & Supabase e-commerce catalog and admin management portal for water treatment supplies, featuring automatic 80% pricing markup, custom image watermarking, real-time push notifications, and customer inquiry & review workflows.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'PWA', 'Vercel'],
    github: 'https://github.com/Marnol20/Personal-Sales-E-Commerce-Website',
    live: 'https://cebuplumbing.vercel.app',
    label: 'CLIENT PROJECT / E-COMMERCE + ADMIN PORTAL',
    image: cebuPlumbingEcommerce,
    modalScreens: [
      { src: cebuPlumbingEcommerce, label: 'E-Commerce Storefront' },
      { src: cebuPlumbingProducts, label: 'Product Catalog' },
      { src: cebuPlumbingAdmin, label: 'Admin Management Portal' },
    ],
    caption: 'E-COMMERCE & ADMIN PORTAL',
    highlights: [
      'Full-stack React & Supabase product catalog for water treatment supplies and plumbing services',
      'Automatic 80% pricing markup engine and custom image watermarking for product uploads',
      'Real-time push notifications for incoming customer cart inquiries and orders',
      'Dedicated Admin Management Portal for products, categories, inquiries, and customer reviews',
    ],
  },
  {
    number: '04',
    title: 'm-loot POS',
    description: 'Role-based point-of-sale web app for fast cart checkout, automatic VAT and discount calculation, inventory and customer management, and printable receipt tracking.',
    stack: ['Cloudflare Workers', 'Cloudflare D1', 'JavaScript', 'Bootstrap 5', 'Laravel', 'MySQL'],
    github: 'https://github.com/Marnol20/M-Loot',
    live: 'https://pos.devbased.workers.dev',
    label: 'FULL-STACK / POS + RETAIL',
    image: mlootLogin,
    modalScreens: [
      { src: mlootLogin, label: 'Login Terminal' },
      { src: mlootAdmin, label: 'Admin Dashboard' },
      { src: mlootCashier, label: 'Cashier Workspace' },
    ],
    caption: 'LIVE POS TERMINAL',
    highlights: [
      'Fast cart checkout with automatic VAT, discount, and change calculation',
      'Role-based Admin Control Center and Cashier Workspace access control',
      'Product inventory SKU/stock management and customer profile tracking',
      'Printable sales receipts and full transaction history deployed on Cloudflare Workers & D1',
    ],
  },
  {
    number: '05',
    title: 'TuloClicks',
    description: 'An event and conference management system built to simplify planning, coordination, and attendee workflows.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'MySQL'],
    github: 'https://github.com/Marnol20/TuloClicks',
    live: 'https://tuloclicks.vercel.app/',
    label: 'FEATURED PROJECT',
    image: tuloclicksAdmin,
    modalScreens: [
      { src: tuloclicksAdmin, label: 'Admin Dashboard' },
      { src: tuloclicksOrganizer, label: 'Organizer Dashboard' },
      { src: tuloclicksUser, label: 'User Home' },
    ],
    caption: 'ADMIN, ORGANIZER & USER DASHBOARDS',
    highlights: [
      'Event creation, approval workflows, and conference scheduling',
      'Attendee event discovery with online ticket booking',
      'Payment management and QR code-based digital ticketing',
      'Dedicated interfaces for administrators, organizers, and attendees',
    ],
  },
  {
    number: '06',
    title: 'Your Property Partner',
    description: 'Luxury real estate agent portfolio website for showcasing Kalea Heights by DMCI Homes in Cebu City, featuring interactive unit-type inquiry prefill, a filterable lightbox gallery, Google Maps directions, and direct multi-channel client lead capture.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'Responsive UI', 'Vercel'],
    github: 'https://github.com/Marnol20/real-estate-agent-website',
    live: 'https://yourpropertypartner.vercel.app/',
    label: 'WEB APP / REAL ESTATE',
    image: propertyPartnerPreview,
    modalScreens: [
      { src: propertyPartnerPreview, label: 'Hero Preview' },
      { src: propertyPartnerAbout, label: 'About Consultant' },
      { src: propertyPartnerDevelopment, label: 'Featured Development' },
      { src: propertyPartnerAmenities, label: 'Amenities' },
      { src: propertyPartnerInquiry, label: 'Property Inquiry' },
    ],
    caption: 'PLATFORM PREVIEW',
    highlights: [
      'Luxury property showcase for Kalea Heights by DMCI Homes in Cebu City',
      'Interactive unit-type selection with automatic inquiry form prefill',
      'Filterable full-screen lightbox gallery for units and amenities',
      'Integrated Google Maps directions and multi-channel client lead capture',
    ],
  },
  {
    number: '07',
    title: 'SafeDegrees',
    description: 'SafeDegrees reads water temperature in real time with a waterproof DS18B20 thermal probe and an ESP32 microcontroller. It warns users with dysesthesia (impaired heat/cold sensation) through a Flutter mobile app, a cloud dashboard, and Bluetooth A2DP spoken voice alerts.',
    stack: ['Flutter', 'Dart', 'ESP32', 'C++', 'DS18B20 Probe', 'Node.js', 'Render'],
    github: 'https://github.com/cindigo-09/SafeDegrees-ESP32_Project',
    live: 'https://safedegrees.onrender.com/',
    label: 'IOT / MOBILE & CLOUD',
    image: safedegreesDashboard,
    modalScreens: [
      { src: safedegreesDashboard, label: 'Web Dashboard' },
      { src: safedegreesMobile, label: 'Mobile App' },
      { src: safedegreesPrototype, label: 'Hardware Prototype' },
      { src: safedegreesWiring, label: 'ESP32 Circuit' },
    ],
    caption: 'CLOUD DASHBOARD, MOBILE APP & HARDWARE',
    highlights: [
      'Real-time water temperature monitoring over local Wi-Fi and cloud sync using ESP32 and a waterproof DS18B20 probe',
      'Smart HOT (≥35°C) and COLD (≤20°C) threshold alarms with hysteresis to prevent false triggers',
      'Multi-device audio alerts across the Flutter mobile app, web browser, and paired Bluetooth A2DP speakers',
      'Event logging, live trend history charts, and configurable safety thresholds built for users with dysesthesia',
    ],
  },
  {
    number: '08',
    title: 'GiftGlow',
    description: 'Collaborative interactive Christmas gifting web app featuring real-time tree and gift customization, multi-contributor invites, auto-fitted multi-wallet QR framing, and edge persistence on Cloudflare.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Cloudflare Workers', 'Cloudflare D1'],
    github: 'https://github.com/Marnol20/GiftGlow',
    live: 'https://giftglow.devbased.workers.dev',
    label: 'FULL-STACK / WEB APP',
    image: giftglowHero,
    modalScreens: [
      { src: giftglowHero, label: 'Landing Page' },
      { src: giftglowCustomizer, label: 'Tree Customizer' },
      { src: giftglowThemes, label: 'Themes & Contributors' },
      { src: giftglowLiveTree, label: 'Public Christmas Tree' },
      { src: giftglowWishes, label: 'Holiday Wishes' },
      { src: giftglowInvite, label: 'Contributor Invite' },
    ],
    caption: 'COLLABORATIVE GIFTING PLATFORM',
    highlights: [
      'Real-time interactive Christmas tree and gift box customization with festive themes and snowfall',
      'Multi-contributor invite links supporting up to 20 family members or friends on one shared tree',
      'Auto-fitted multi-wallet QR framing for GCash, Maya, GoTyme, SeaBank, and Bank QR codes',
      'Public holiday wishes board and edge persistence powered by Cloudflare Workers & D1',
    ],
  },
  {
    number: '09',
    title: 'SmartAssist',
    description: 'A planned AI productivity concept for tasks, schedules, deadlines, and role-specific support.',
    stack: ['AI API', 'Productivity'],
    status: 'Concept / planned',
    label: 'CONCEPT / PLANNED',
    concept: true,
    image: null,
    highlights: [
      'Role-tailored AI productivity assistance for daily academic and work tasks',
      'Smart priority suggestions for upcoming schedules and deadlines',
      'Planned AI API integration for contextual reminders and workflow planning',
    ],
  },
];

const credentials = [
  {
    number: '01',
    type: 'ACADEMIC RECOGNITION',
    title: 'Top 5 — Web Development Examination',
    detail: 'Ranked Top 5 in the First-Year Web Development Examination.',
    meta: 'University of Cebu – Lapu-Lapu and Mandaue',
  },
  {
    number: '02',
    type: 'CONFERENCE',
    title: 'ICT Congress',
    detail: 'Participated across the 2024, 2025, and 2026 ICT Congress sessions.',
    meta: '2024 – 2026 • University of Cebu – Lapu-Lapu and Mandaue',
  },
  {
    number: '03',
    type: 'CERTIFICATE OF PARTICIPATION',
    title: 'Tech Talk: Networking',
    detail: 'Awarded Certificate of Participation during College Days 2025.',
    meta: 'College Days 2025 • University of Cebu – Lapu-Lapu and Mandaue',
  },
];

const navItems = [['home', 'Home'], ['projects', 'Projects'], ['skills', 'Skills'], ['credentials', 'Credentials'], ['contact', 'Contact']];
const EMAIL_ADDRESS = 'tolo.marnoljay.2@gmail.com';
const EMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}`;
const EMAIL_MAILTO_URL = `mailto:${EMAIL_ADDRESS}`;

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking API');
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [isMobilePointer, setIsMobilePointer] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedScreenIndex, setSelectedScreenIndex] = useState(0);
  const [slideTick, setSlideTick] = useState(0);
  const [visitCount, setVisitCount] = useState(null);
  const headerRef = useRef(null);
  const heroRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const introDuration = reducedMotion ? 120 : 1150;
    document.body.classList.add('intro-active');
    const introTimer = window.setTimeout(() => {
      setIntroComplete(true);
      document.body.classList.remove('intro-active');
    }, introDuration);
    return () => {
      window.clearTimeout(introTimer);
      document.body.classList.remove('intro-active');
    };
  }, []);

  useEffect(() => {
    const PREVIOUS_VISITORS = 7;
    const countStorageKey = 'mjt_portfolio_unique_visitors';
    const deviceFlagKey = 'mjt_portfolio_device_counted';
    const deviceAlreadyCounted = window.localStorage.getItem(deviceFlagKey) === '1';
    const endpoint = deviceAlreadyCounted
      ? 'https://api.counterapi.dev/v1/marnol-jay-tolo-portfolio/unique-visitors'
      : 'https://api.counterapi.dev/v1/marnol-jay-tolo-portfolio/unique-visitors/up';

    fetch(endpoint)
      .then((res) => {
        if (!res.ok) throw new Error('Counter API error');
        return res.json();
      })
      .then((data) => {
        if (typeof data?.count === 'number') {
          const totalVisitors = PREVIOUS_VISITORS + data.count;
          setVisitCount(totalVisitors);
          window.localStorage.setItem(countStorageKey, String(totalVisitors));
          window.localStorage.setItem(deviceFlagKey, '1');
        }
      })
      .catch(() => {
        const cached = Number(window.localStorage.getItem(countStorageKey) || String(PREVIOUS_VISITORS));
        const nextCount = deviceAlreadyCounted ? Math.max(PREVIOUS_VISITORS, cached) : cached + 1;
        window.localStorage.setItem(countStorageKey, String(nextCount));
        window.localStorage.setItem(deviceFlagKey, '1');
        setVisitCount(nextCount);
      });
  }, []);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL || ''}/api/health`)
      .then((response) => {
        if (!response.ok) throw new Error('Health check failed');
        return response.json();
      })
      .then(() => setBackendStatus('API online'))
      .catch(() => setBackendStatus('API offline'));
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || selectedProject) return undefined;
    const timer = window.setInterval(() => {
      setSlideTick((tick) => tick + 1);
    }, 10000);
    return () => window.clearInterval(timer);
  }, [selectedProject]);

  useEffect(() => {
    const sections = navItems.map(([id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0.1, 0.4, 0.8] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
    return () => revealObserver.disconnect();
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    const wrapEl = portraitWrapRef.current;
    if (!heroEl || !wrapEl) return undefined;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointerQuery = window.matchMedia('(hover: none), (pointer: coarse)');
    if (reducedMotionQuery.matches || coarsePointerQuery.matches) return undefined;

    let targetRx = 0;
    let targetRy = 0;
    let targetSx = 0;
    let targetSy = 0;
    let curRx = 0;
    let curRy = 0;
    let curSx = 0;
    let curSy = 0;
    let rafId = null;

    const tick = () => {
      const ease = 0.075;
      curRx += (targetRx - curRx) * ease;
      curRy += (targetRy - curRy) * ease;
      curSx += (targetSx - curSx) * ease;
      curSy += (targetSy - curSy) * ease;

      wrapEl.style.setProperty('--tilt-x', `${curRx.toFixed(3)}deg`);
      wrapEl.style.setProperty('--tilt-y', `${curRy.toFixed(3)}deg`);
      wrapEl.style.setProperty('--shift-x', `${curSx.toFixed(2)}px`);
      wrapEl.style.setProperty('--shift-y', `${curSy.toFixed(2)}px`);

      const settled =
        Math.abs(targetRx - curRx) < 0.005 &&
        Math.abs(targetRy - curRy) < 0.005 &&
        Math.abs(targetSx - curSx) < 0.01 &&
        Math.abs(targetSy - curSy) < 0.01;

      if (settled) {
        rafId = null;
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const rect = heroEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));

      targetRy = nx * 3.8;
      targetRx = -ny * 3.0;
      targetSx = nx * 7;
      targetSy = ny * 5;
      scheduleTick();
    };

    const handlePointerLeave = () => {
      targetRx = 0;
      targetRy = 0;
      targetSx = 0;
      targetSy = 0;
      scheduleTick();
    };

    heroEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    heroEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    return () => {
      heroEl.removeEventListener('pointermove', handlePointerMove);
      heroEl.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      wrapEl.style.removeProperty('--tilt-x');
      wrapEl.style.removeProperty('--tilt-y');
      wrapEl.style.removeProperty('--shift-x');
      wrapEl.style.removeProperty('--shift-y');
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const query = window.matchMedia('(pointer: coarse), (max-width: 768px)');
    const syncPointer = () => setIsMobilePointer(query.matches);
    syncPointer();
    if (typeof query.addEventListener === 'function') {
      query.addEventListener('change', syncPointer);
      return () => query.removeEventListener('change', syncPointer);
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const handleOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 700) setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleOutsideClick);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleOutsideClick);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  useEffect(() => () => {
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
  }, []);

  const markCopied = () => {
    setEmailCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setEmailCopied(false), 2400);
  };

  const fallbackCopy = (text) => {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, text.length);
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (copied) markCopied();
    } catch (_err) {
      // Ignore if clipboard is blocked by host webview
    }
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard
        .writeText(EMAIL_ADDRESS)
        .then(markCopied)
        .catch(() => fallbackCopy(EMAIL_ADDRESS));
    } else {
      fallbackCopy(EMAIL_ADDRESS);
    }
  };

  const emailHref = isMobilePointer ? EMAIL_MAILTO_URL : EMAIL_COMPOSE_URL;
  const emailLinkProps = isMobilePointer ? {} : { target: '_blank', rel: 'noreferrer' };

  return (
    <div className={`app ${introComplete ? 'is-ready' : ''}`}>
      {!introComplete && (
        <div className="intro-loader" role="status" aria-label="Loading portfolio">
          <div className="intro-logo"><span>MJT</span><b>.</b></div>
          <div className="intro-line" aria-hidden="true" />
          <span className="intro-caption">PORTFOLIO / 2026</span>
        </div>
      )}
      <CursorTrail />
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`} ref={headerRef}>
        <nav className="nav container" aria-label="Primary navigation">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="MJT home"><span className="brand-mark">MJT</span><span className="brand-dot">.</span></a>
          <div id="site-menu" className={`nav-menu ${menuOpen ? 'is-open' : ''}`}>
            {navItems.map(([id, label]) => <a className={activeSection === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu} key={id}>{label}</a>)}
            <a className="nav-menu-status" href="#contact" onClick={closeMenu}><span aria-hidden="true" /> Open for Internship</a>
          </div>
          <a className="availability" href="#contact" onClick={closeMenu}><span /> Open for Internship</a>
          <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} type="button" aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span /><b className="sr-only">Menu</b>
          </button>
        </nav>
      </header>

      <main>
        <section id="home" className="hero container" ref={heroRef}>
          <div className="hero-guide" aria-hidden="true"><span>01</span><i /><span>05</span></div>
          <div className="hero-copy">
            <p className="eyebrow reveal reveal-one">BSIT STUDENT <i /> OPEN FOR INTERNSHIP</p>
            <h1 className="reveal reveal-two">I build systems<br />that <em>solve</em> real<br />problems.</h1>
            <p className="lead reveal reveal-three">I&apos;m Marnol Jay Tolo, an Information Technology student seeking an internship opportunity to apply my technical training, support team goals, and contribute dependable work while growing alongside experienced professionals.</p>
            <div className="actions reveal reveal-four"><a className="button primary" href="#projects">View projects <Arrow /></a><a className="button secondary" href="#contact">Let&apos;s connect <span aria-hidden="true">→</span></a></div>
            <div className="socials reveal reveal-four">
              <span className="social-label">CONNECT</span>
              <a href="https://github.com/Marnol20" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
              <a href="https://www.linkedin.com/in/marnol-jay-tolo-309ab62a0" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
              <a href={emailHref} {...emailLinkProps}>Email <Arrow /></a>
              <a href={`${process.env.PUBLIC_URL}/Marnol_Jay_Tolo_Resume.pdf`} target="_blank" rel="noreferrer">Resume <Arrow /></a>
              <small>
                <span className={backendStatus === 'API online' ? 'online' : 'online'} />
                {backendStatus === 'API online' ? 'API online' : 'Cebu, PH • Open for OJT'}
              </small>
            </div>
          </div>
          <div className="portrait-wrap reveal reveal-portrait" ref={portraitWrapRef}>
            <div className="portrait-backdrop" aria-hidden="true">
              <span className="portrait-monogram">MJT</span>
              <span className="portrait-liquid" />
            </div>
            <div className="hero-portrait">
              <img src={portrait} alt="Marnol Jay Tolo" />
              <div className="portrait-caption">
                <strong>MARNOL JAY TOLO</strong>
                <span>DEVELOPER / BSIT</span>
              </div>
            </div>
          </div>
          <a className="scroll-note" href="#projects" aria-label="Scroll to projects">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
        </section>

        <section id="projects" className="section container">
          <div className="section-intro reveal"><p className="eyebrow">02 / SELECTED WORK</p><h2>Projects that turn<br /><em>ideas into systems.</em></h2><p>Projects that reflect a practical approach to software, from event workflows to AI and IoT concepts.</p></div>
          <div className="project-list">
            {projects.map((project, index) => {
              const allScreens = project.modalScreens || project.gallery || [];
              const galleryPageCount = project.gallery ? Math.max(1, Math.ceil(allScreens.length / 2)) : 1;
              const galleryStart = project.gallery ? (slideTick % galleryPageCount) * 2 : 0;
              const visibleGallery = project.gallery ? allScreens.slice(galleryStart, galleryStart + 2) : [];
              const activeImageIndex = !project.gallery && allScreens.length > 1 ? slideTick % allScreens.length : 0;
              const activeImageScreen = !project.gallery && allScreens.length > 0 ? allScreens[activeImageIndex] : null;

              return (
              <article className={`project-row reveal ${index % 2 ? 'project-row-reverse' : ''}`} key={project.title}>
                <div
                  className={`project-visual project-visual-clickable ${project.concept ? 'project-visual-concept' : ''} ${project.gallery ? 'project-visual-gallery' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${project.title} preview and features`}
                  onClick={() => {
                    setSelectedScreenIndex(project.gallery ? galleryStart : activeImageIndex);
                    setSelectedProject(project);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedScreenIndex(project.gallery ? galleryStart : activeImageIndex);
                      setSelectedProject(project);
                    }
                  }}
                >
                  <div className="project-window">
                    <div className="project-window-bar" aria-hidden="true">
                      <i /><i /><i />
                      <span>{project.title}</span>
                      <b className="project-expand-hint">Click to inspect ↗</b>
                    </div>
                    {project.gallery ? (
                      <div className="project-gallery">
                        {visibleGallery.map((screen, offset) => (
                          <figure
                            className="project-screen project-slide-fade"
                            key={screen.src}
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedScreenIndex(galleryStart + offset);
                              setSelectedProject(project);
                            }}
                          >
                            <img src={screen.src} alt={`${project.title} ${screen.label}`} />
                            <figcaption>{screen.label}</figcaption>
                          </figure>
                        ))}
                      </div>
                    ) : activeImageScreen ? (
                      <img key={activeImageScreen.src} className="project-image project-slide-fade" src={activeImageScreen.src} alt={`${project.title} — ${activeImageScreen.label}`} />
                    ) : project.image ? (
                      <img className="project-image" src={project.image} alt={`${project.title} project screenshot`} />
                    ) : (
                      <div className="visual-placeholder" aria-hidden="true">
                        <span>{project.concept ? 'CONCEPT / EXPLORATION' : 'PROJECT VISUAL'}</span>
                        <strong>{project.title}</strong>
                        {project.concept ? <div className="concept-topics"><span>Tasks</span><span>Schedules</span><span>Deadlines</span><span>AI assistance</span></div> : <i />}
                      </div>
                    )}
                  </div>
                  <span className="visual-caption">{activeImageScreen && allScreens.length > 1 ? activeImageScreen.label.toUpperCase() : (project.caption || (project.concept ? 'CONCEPT PRESENTATION' : 'SCREENSHOT READY'))}</span>
                </div>
                <div className="project-info">
                  <div className="project-top"><span>{project.number} / {project.label}</span>{project.status && <strong>{project.status}</strong>}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-bottom">
                    <div>{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                    {(project.github || project.live) && (
                      <div className="project-links">
                        {project.live && <a className="project-link-live" href={project.live} target="_blank" rel="noreferrer">Live <Arrow /></a>}
                        {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>}
                      </div>
                    )}
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </section>

        <SkillsSection />

        <section id="credentials" className="section container credentials-section">
          <div className="section-intro reveal">
            <p className="eyebrow">04 / CERTIFICATIONS &amp; RECOGNITION</p>
            <h2>Credentials and<br /><em>academic milestones.</em></h2>
            <p>Recognitions, technical talks, and conferences that reflect consistent growth and engagement in IT.</p>
          </div>
          <div className="credentials-grid">
            {credentials.map((item, index) => (
              <article
                className="credential-card reveal"
                style={{ '--skill-delay': `${index * 75}ms` }}
                key={item.title}
              >
                <div className="credential-top">
                  <span className="skill-number">{item.number}</span>
                  <span className="credential-type">{item.type}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <span className="credential-meta">{item.meta}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact container reveal">
          <p className="eyebrow">05 / INTERNSHIP &amp; CONTACT</p>
          <h2>Looking for a dedicated<br /><em>IT intern?</em></h2>
          <p className="contact-copy">I&apos;m an Information Technology student seeking an internship (OJT) opportunity where I can apply my technical training, adapt quickly to professional workflows, and contribute dependable work to daily operations.</p>
          <div className="internship-meta" aria-label="Internship availability details">
            <div><span>ROLE</span><strong>Information Technology Intern (OJT)</strong></div>
            <div><span>LOCATION</span><strong>Cebu, PH (On-site / Hybrid)</strong></div>
            <div><span>AVAILABILITY</span><strong>Ready for Internship</strong></div>
          </div>
          <div className="contact-links">
            <a href={emailHref} {...emailLinkProps} data-detail="tolo.marnoljay.2@gmail.com" aria-label="Email: tolo.marnoljay.2@gmail.com">Email me <Arrow /></a>
            <button type="button" className="copy-email-btn" onClick={handleCopyEmail} aria-live="polite">
              {emailCopied ? 'Email copied ✓' : 'Copy email'}
            </button>
            <a href={`${process.env.PUBLIC_URL}/Marnol_Jay_Tolo_Resume.pdf`} target="_blank" rel="noreferrer" data-detail="View / Download Resume (PDF)" aria-label="View Marnol Jay Tolo Resume PDF">Resume <Arrow /></a>
            <a href="https://github.com/Marnol20" target="_blank" rel="noreferrer" data-detail="github.com/Marnol20" aria-label="GitHub: github.com/Marnol20">GitHub <Arrow /></a>
            <a href="https://www.linkedin.com/in/marnol-jay-tolo-309ab62a0" target="_blank" rel="noreferrer" data-detail="linkedin.com/in/marnol-jay-tolo-309ab62a0" aria-label="LinkedIn: linkedin.com/in/marnol-jay-tolo-309ab62a0">LinkedIn <Arrow /></a>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="container"><span className="brand-mark">MJT<span className="brand-dot">.</span></span><span>Built with purpose.</span><span>© {new Date().getFullYear()} Marnol Jay Tolo</span></div></footer>
      {visitCount !== null && (
        <div className="visitor-badge" title={`${visitCount.toLocaleString()} unique visitors`} aria-label={`${visitCount.toLocaleString()} unique visitors`}>
          <svg className="visitor-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <span>{visitCount.toLocaleString()}</span>
        </div>
      )}
      <ScrollControls />
      <ProjectModal
        project={selectedProject}
        initialScreenIndex={selectedScreenIndex}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
