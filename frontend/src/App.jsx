import { useEffect, useRef, useState } from 'react';
import './App.css';
import portrait from './assets/images/marnol-jay-tolo-suit.png';
import CursorTrail from './components/CursorTrail';
import ScrollControls from './components/ScrollControls';

const projects = [
  { number: '01', title: 'TuloClicks', description: 'An event and conference management system built to simplify planning, coordination, and attendee workflows.', stack: ['React', 'Node.js'], github: 'https://github.com/Marnol20/TuloClicks', label: 'FEATURED PROJECT', featured: true, image: null },
  { number: '02', title: 'AquaGas', description: 'An AI-IoT mobile platform for biogas monitoring and safety featuring real-time methane, pressure, and temperature telemetry, automated safety alerts and valve interlocks, Random Forest AI biogas yield predictions, and waste collection scheduling.', stack: ['Flutter', 'Node.js', 'FastAPI', 'ESP32', 'Supabase'], github: 'https://github.com/ZildjianFreudPino/aquagas-ai-iot', label: 'CAPSTONE / AI + IOT', image: null },
  { number: '03', title: 'Alumni System', description: 'A centralized platform for alumni records, communication, and engagement.', stack: ['Laravel', 'MySQL'], github: 'https://github.com/Marnol20/APPSDEV-BOOKMONITORING', label: 'WEB SYSTEM', image: null },
  { number: '04', title: 'SmartAssist', description: 'A planned AI productivity concept for tasks, schedules, deadlines, and role-specific support.', stack: ['AI API', 'Productivity'], status: 'Concept / planned', label: 'CONCEPT / PLANNED', concept: true, image: null },
];

const skillGroups = [
  [
    'Frontend Development',
    ['HTML', 'CSS', 'JavaScript', 'React', 'Figma', 'Bootstrap', 'Tailwind CSS', 'Responsive Web Design'],
  ],
  [
    'Backend Development',
    ['Node.js', 'PHP', 'Laravel', 'C#', 'Java', 'Python'],
  ],
  [
    'Database Management',
    ['MySQL', 'PostgreSQL', 'Database Design', 'Database Normalization', 'SQL Query Optimization', 'Supabase'],
  ],
  [
    'Tools & Development',
    ['GitHub', 'Git', 'Visual Studio Code', 'Visual Studio', 'Postman', 'Docker', 'XAMPP', 'phpMyAdmin', 'Linux / Ubuntu', 'Cisco Packet Tracer'],
  ],
  [
    'Cloud & Deployment',
    ['Railway', 'Vercel'],
  ],
  [
    'IoT & Artificial Intelligence',
    ['Internet of Things (IoT)', 'Artificial Intelligence (AI)', 'ESP32', 'Arduino IDE', 'HTTP Communication', 'Sensor Integration', 'IoT System Integration'],
  ],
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
const EMAIL_COMPOSE_URL = 'https://mail.google.com/mail/?view=cm&fs=1&to=tolo.marnoljay.2@gmail.com';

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
  const heroRef = useRef(null);
  const portraitWrapRef = useRef(null);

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
    fetch(`${process.env.REACT_APP_API_URL || ''}/api/health`)
      .then((response) => {
        if (!response.ok) throw new Error('Health check failed');
        return response.json();
      })
      .then(() => setBackendStatus('API online'))
      .catch(() => setBackendStatus('API offline'));
  }, []);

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

  const handleCopyEmail = () => {
    const email = 'tolo.marnoljay.2@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => {
        setEmailCopied(true);
        window.setTimeout(() => setEmailCopied(false), 2200);
      }).catch(() => {});
    }
  };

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
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <nav className="nav container" aria-label="Primary navigation">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="MJT home"><span className="brand-mark">MJT</span><span className="brand-dot">.</span></a>
          <div id="site-menu" className={`nav-menu ${menuOpen ? 'is-open' : ''}`}>
            {navItems.map(([id, label]) => <a className={activeSection === id ? 'active' : ''} href={`#${id}`} onClick={closeMenu} key={id}>{label}</a>)}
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
              <a href={EMAIL_COMPOSE_URL} target="_blank" rel="noreferrer">Email <Arrow /></a>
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
            {projects.map((project, index) => (
              <article className={`project-row reveal ${index % 2 ? 'project-row-reverse' : ''}`} key={project.title}>
                <div className={`project-visual ${project.concept ? 'project-visual-concept' : ''}`} aria-label={`${project.title} visual placeholder`}>
                  <div className="project-window">
                    <div className="project-window-bar" aria-hidden="true"><i /><i /><i /><span>{project.title}</span></div>
                    {project.image ? <img className="project-image" src={project.image} alt={`${project.title} project screenshot`} /> : (
                      <div className="visual-placeholder" aria-hidden="true">
                        <span>{project.concept ? 'CONCEPT / EXPLORATION' : 'PROJECT VISUAL'}</span>
                        <strong>{project.title}</strong>
                        {project.concept ? <div className="concept-topics"><span>Tasks</span><span>Schedules</span><span>Deadlines</span><span>AI assistance</span></div> : <i />}
                      </div>
                    )}
                  </div>
                  <span className="visual-caption">{project.concept ? 'CONCEPT PRESENTATION' : 'SCREENSHOT READY'}</span>
                </div>
                <div className="project-info">
                  <div className="project-top"><span>{project.number} / {project.label}</span>{project.status && <strong>{project.status}</strong>}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-bottom"><div>{project.stack.map((item) => <span key={item}>{item}</span>)}</div>{project.github && <a href={project.github} target="_blank" rel="noreferrer">View project <Arrow /></a>}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section container skills-section">
          <div className="section-intro reveal">
            <p className="eyebrow">03 / CAPABILITIES</p>
            <h2>Tools I use to build<br /><em>and experiment.</em></h2>
            <p>A growing set of tools and technologies used to learn, build, and ship practical projects.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map(([group, skills], index) => (
              <div
                className="skill-group reveal"
                style={{ '--skill-delay': `${index * 65}ms` }}
                key={group}
              >
                <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{group}</h3>
                <ul>
                  {skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="strengths-bar reveal" aria-label="Personal strengths">
            <span className="strengths-label">PERSONAL STRENGTHS</span>
            <p>Teamwork, consistency, integrity, and willingness to learn.</p>
          </div>
        </section>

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
            <a href={EMAIL_COMPOSE_URL} target="_blank" rel="noreferrer" data-detail="tolo.marnoljay.2@gmail.com" aria-label="Email: tolo.marnoljay.2@gmail.com">Email me <Arrow /></a>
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
      <ScrollControls />
    </div>
  );
}

export default App;
