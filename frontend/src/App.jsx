import { useEffect, useState } from 'react';
import './App.css';
import portrait from './assets/images/marnol-jay-tolo-new.png';
import CursorTrail from './components/CursorTrail';

const projects = [
  { number: '01', title: 'TuloClicks', description: 'An event and conference management system built to simplify planning, coordination, and attendee workflows.', stack: ['React', 'Node.js'], github: 'https://github.com/Marnol20/TuloClicks', label: 'FEATURED PROJECT', featured: true, image: null },
  { number: '02', title: 'AquaGas', description: 'An AI-IoT mobile application for gas monitoring and safety, with organic-waste tracking, biogas monitoring, AI analysis, and early-warning alerts.', stack: ['React', 'Express'], github: 'https://github.com/ZildjianFreudPino/aquagas-ai-iot', label: 'AI + IOT', image: null },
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

const navItems = [['home', 'Home'], ['projects', 'Projects'], ['skills', 'Skills'], ['contact', 'Contact']];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking API');
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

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

  const closeMenu = () => setMenuOpen(false);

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
          <a className="availability" href="#contact"><span /> Available for Hire</a>
          <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} type="button" aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span /><b className="sr-only">Menu</b>
          </button>
        </nav>
      </header>

      <main>
        <section id="home" className="hero container">
          <div className="hero-guide" aria-hidden="true"><span>01</span><i /><span>04</span></div>
          <div className="hero-copy">
            <p className="eyebrow reveal reveal-one">BSIT STUDENT <i /> DEVELOPER</p>
            <h1 className="reveal reveal-two">I build systems<br />that <em>solve</em> real<br />problems.</h1>
            <p className="lead reveal reveal-three">A BSIT student focused on practical software, thoughtful interfaces, and technology that makes everyday work better.</p>
            <div className="actions reveal reveal-four"><a className="button primary" href="#projects">View projects <Arrow /></a><a className="button secondary" href="mailto:tolo.marnoljay.2@gmail.com">Let&apos;s connect <span aria-hidden="true">→</span></a></div>
            <div className="socials reveal reveal-four">
              <span className="social-label">CONNECT</span>
              <a href="https://github.com/Marnol20" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
              <a href="https://www.linkedin.com/in/marnol-jay-tolo-309ab62a0" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
              <a href="mailto:tolo.marnoljay.2@gmail.com">Email <Arrow /></a>
              <small><span className={backendStatus === 'API online' ? 'online' : ''} /> {backendStatus}</small>
            </div>
          </div>
          <div className="portrait-wrap reveal reveal-portrait">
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
          <p className="scroll-note" aria-hidden="true">SCROLL TO EXPLORE <span>↓</span></p>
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
        </section>

        <section id="contact" className="contact container reveal"><p className="eyebrow">04 / CONTACT</p><h2>Have something<br /><em>worth building?</em></h2><p className="contact-copy">I&apos;m open to learning, collaborating, and contributing to useful software projects.</p><div className="contact-links"><a href="mailto:tolo.marnoljay.2@gmail.com" data-detail="tolo.marnoljay.2@gmail.com" aria-label="Email: tolo.marnoljay.2@gmail.com">Let&apos;s talk <Arrow /></a><a href="https://github.com/Marnol20" target="_blank" rel="noreferrer" data-detail="github.com/Marnol20" aria-label="GitHub: github.com/Marnol20">GitHub <Arrow /></a><a href="https://www.linkedin.com/in/marnol-jay-tolo-309ab62a0" target="_blank" rel="noreferrer" data-detail="linkedin.com/in/marnol-jay-tolo-309ab62a0" aria-label="LinkedIn: linkedin.com/in/marnol-jay-tolo-309ab62a0">LinkedIn <Arrow /></a></div></section>
      </main>
      <footer className="footer"><div className="container"><span className="brand-mark">MJT<span className="brand-dot">.</span></span><span>Built with purpose.</span><span>© {new Date().getFullYear()} Marnol Jay Tolo</span></div></footer>
    </div>
  );
}

export default App;
