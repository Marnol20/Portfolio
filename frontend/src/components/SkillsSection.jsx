import { useState } from 'react';

const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    number: '01',
    shortLabel: 'Frontend',
    title: 'Frontend Development',
    skills: [
      { name: 'HTML', icon: 'html', accent: '#f97316', description: 'Semantic markup language used to structure accessible, well-organized web pages and applications.' },
      { name: 'CSS', icon: 'css', accent: '#38bdf8', description: 'Stylesheet language for crafting layouts, typography, responsive grids, and smooth visual animations.' },
      { name: 'JavaScript', icon: 'js', accent: '#facc15', description: 'Core web programming language for interactive UI logic, DOM manipulation, and asynchronous API calls.' },
      { name: 'React', icon: 'react', accent: '#38bdf8', description: 'Component-based library for building modular, reactive single-page web applications.' },
      { name: 'Figma', icon: 'figma', accent: '#c084fc', description: 'Collaborative UI/UX design tool for wireframing, prototyping, and building interface layouts.' },
      { name: 'Bootstrap', icon: 'bootstrap', accent: '#a78bfa', description: 'Responsive CSS component framework for rapidly building consistent, mobile-ready web interfaces.' },
      { name: 'Tailwind CSS', icon: 'tailwind', accent: '#2dd4bf', description: 'Utility-first CSS framework for styling custom, responsive interfaces directly in markup.' },
      { name: 'Responsive Web Design', icon: 'responsive', accent: '#78e695', description: 'Designing fluid layouts and touch-friendly interfaces that adapt cleanly across desktop, tablet, and mobile.' },
    ],
  },
  {
    id: 'backend',
    number: '02',
    shortLabel: 'Backend',
    title: 'Backend Development',
    skills: [
      { name: 'Node.js', icon: 'node', accent: '#78e695', description: 'JavaScript runtime for building fast server-side APIs, real-time services, and backend workflows.' },
      { name: 'PHP', icon: 'php', accent: '#818cf8', description: 'Server-side scripting language used to power dynamic web applications and database-driven systems.' },
      { name: 'Laravel', icon: 'laravel', accent: '#f87171', description: 'PHP web framework with MVC architecture, routing, authentication, and Eloquent ORM.' },
      { name: 'C#', icon: 'csharp', accent: '#a78bfa', description: 'Object-oriented language for building structured desktop, web, and enterprise .NET applications.' },
      { name: 'Java', icon: 'java', accent: '#fb923c', description: 'Strongly typed, object-oriented programming language used for scalable software and academic systems.' },
      { name: 'Python', icon: 'python', accent: '#facc15', description: 'Versatile language used for backend APIs, automation scripts, data processing, and AI services.' },
    ],
  },
  {
    id: 'database',
    number: '03',
    shortLabel: 'Database',
    title: 'Database Management',
    skills: [
      { name: 'MySQL', icon: 'database', accent: '#38bdf8', description: 'Relational database management system for structured data storage, queries, and web app backends.' },
      { name: 'PostgreSQL', icon: 'postgres', accent: '#60a5fa', description: 'Advanced open-source relational database known for reliability, complex queries, and data integrity.' },
      { name: 'MS Access', icon: 'database', accent: '#f43f5e', description: 'Microsoft desktop relational database tool for tables, queries, forms, and small-scale records.' },
      { name: 'SQL Server Management Studio 22', icon: 'database', accent: '#f59e0b', description: 'Microsoft environment for administering SQL Server databases, designing schemas, and running T-SQL queries.' },
      { name: 'Database Design', icon: 'schema', accent: '#78e695', description: 'Modeling entities, relationships, keys, and ERD schemas to represent real-world systems cleanly.' },
      { name: 'Database Normalization', icon: 'layers', accent: '#34d399', description: 'Structuring tables (1NF–3NF) to reduce redundancy and keep relational data consistent.' },
      { name: 'SQL Query Optimization', icon: 'bolt', accent: '#78e695', description: 'Writing efficient joins, filters, and indexes to keep database queries fast and responsive.' },
      { name: 'Supabase', icon: 'supabase', accent: '#3ecf8e', description: 'Open-source Postgres platform providing hosted databases, authentication, and real-time APIs.' },
    ],
  },
  {
    id: 'tools',
    number: '04',
    shortLabel: 'Tools',
    title: 'Tools & Development',
    skills: [
      { name: 'GitHub', icon: 'github', accent: '#e2e8f0', description: 'Cloud platform for hosting repositories, collaborating via pull requests, and tracking project history.' },
      { name: 'Git', icon: 'git', accent: '#fb923c', description: 'Distributed version control system for branching, committing, and managing source code safely.' },
      { name: 'Visual Studio Code', icon: 'code', accent: '#38bdf8', description: 'Lightweight code editor used daily for web, backend, and scripting development.' },
      { name: 'Visual Studio', icon: 'ide', accent: '#a78bfa', description: 'Full-featured Microsoft IDE for C#, .NET development, debugging, and database tooling.' },
      { name: 'Postman', icon: 'postman', accent: '#fb923c', description: 'API testing client for sending HTTP requests, inspecting responses, and verifying backend endpoints.' },
      { name: 'Docker', icon: 'docker', accent: '#38bdf8', description: 'Containerization platform for packaging apps and dependencies into consistent, portable environments.' },
      { name: 'XAMPP', icon: 'server', accent: '#fb923c', description: 'Local Apache, MySQL, and PHP stack for developing and testing server-side web projects.' },
      { name: 'phpMyAdmin', icon: 'table', accent: '#60a5fa', description: 'Web-based administration tool for inspecting MySQL tables, running SQL queries, and managing backups.' },
      { name: 'Linux / Ubuntu', icon: 'terminal', accent: '#f97316', description: 'Command-line environment and operating system for development, scripting, and server workflows.' },
      { name: 'Cisco Packet Tracer', icon: 'network', accent: '#38bdf8', description: 'Network simulation tool for designing, configuring, and troubleshooting routing and switching topologies.' },
    ],
  },
  {
    id: 'cloud',
    number: '05',
    shortLabel: 'Cloud',
    title: 'Cloud & Deployment',
    skills: [
      { name: 'Railway', icon: 'railway', accent: '#c084fc', description: 'Cloud hosting platform for deploying backend APIs, services, and databases with minimal setup.' },
      { name: 'Vercel', icon: 'vercel', accent: '#f4f7f5', description: 'Frontend cloud platform for fast CI/CD Git deployments, custom domains, and global edge delivery.' },
    ],
  },
  {
    id: 'iot-ai',
    number: '06',
    shortLabel: 'IoT & AI',
    title: 'IoT & Artificial Intelligence',
    skills: [
      { name: 'Internet of Things (IoT)', icon: 'iot', accent: '#78e695', description: 'Connecting physical sensors and actuators to software dashboards for real-time monitoring and control.' },
      { name: 'Artificial Intelligence (AI)', icon: 'ai', accent: '#34d399', description: 'Applying machine learning models and AI APIs to generate predictions, alerts, and smart workflows.' },
      { name: 'ESP32', icon: 'chip', accent: '#78e695', description: 'Wi-Fi and Bluetooth microcontroller used to read sensor telemetry and control IoT hardware nodes.' },
      { name: 'Arduino IDE', icon: 'arduino', accent: '#2dd4bf', description: 'Development environment for writing, compiling, and flashing C/C++ firmware onto microcontrollers.' },
      { name: 'HTTP Communication', icon: 'globe', accent: '#38bdf8', description: 'RESTful request-response data exchange between IoT devices, backend APIs, and client apps.' },
      { name: 'Sensor Integration', icon: 'sensor', accent: '#78e695', description: 'Wiring and calibrating gas, pressure, and temperature sensors to capture accurate physical readings.' },
      { name: 'IoT System Integration', icon: 'workflow', accent: '#34d399', description: 'Connecting embedded hardware, API gateways, databases, and mobile apps into one end-to-end system.' },
    ],
  },
];

function TechIcon({ type }) {
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.7',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (type) {
    case 'react':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'html':
      return (
        <svg {...props}>
          <path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z" />
          <path d="M8.5 8h7M9 12h6l-.5 4L12 17l-2.5-1" />
        </svg>
      );
    case 'css':
      return (
        <svg {...props}>
          <path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z" />
          <path d="M8 8.5h8l-1 4H9.5l.4 3.2L12 16.5l2.2-.8" />
        </svg>
      );
    case 'js':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10.5 10v5.5a1.5 1.5 0 0 1-3 0" />
          <path d="M16.5 11.2c-.3-.7-1-1.2-1.8-1.2-1 0-1.7.6-1.7 1.4 0 2.1 3.7 1.2 3.7 3.5 0 1-.8 1.8-2 1.8-1 0-1.8-.5-2.1-1.3" />
        </svg>
      );
    case 'figma':
      return (
        <svg {...props}>
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6z" />
          <path d="M12 3h3a3 3 0 0 1 0 6h-3V3z" />
          <path d="M9 9h3v6H9a3 3 0 0 1 0-6z" />
          <circle cx="15" cy="12" r="3" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3z" />
        </svg>
      );
    case 'bootstrap':
      return (
        <svg {...props}>
          <rect x="4" y="3" width="16" height="18" rx="4" />
          <path d="M9.5 8h3.4a2 2 0 0 1 0 4H9.5V8zM9.5 12h3.8a2 2 0 0 1 0 4H9.5v-4z" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg {...props}>
          <path d="M3.5 10.5c1.2-3 3.2-4.5 6-4.5 3.6 0 4.3 2.7 6.2 3.2 1.3.3 2.4-.2 3.3-1.4-1.2 3-3.2 4.5-6 4.5-3.6 0-4.3-2.7-6.2-3.2-1.3-.3-2.4.2-3.3 1.4z" />
          <path d="M5 16.5c1.2-3 3.2-4.5 6-4.5 3.6 0 4.3 2.7 6.2 3.2 1.3.3 2.4-.2 3.3-1.4-1.2 3-3.2 4.5-6 4.5-3.6 0-4.3-2.7-6.2-3.2-1.3-.3-2.4.2-3.3 1.4z" />
        </svg>
      );
    case 'responsive':
      return (
        <svg {...props}>
          <rect x="2.5" y="4.5" width="14" height="10.5" rx="1.8" />
          <path d="M6.5 18.5h6M9.5 15v3.5" />
          <rect x="16" y="9" width="5.5" height="10" rx="1.2" />
        </svg>
      );
    case 'node':
      return (
        <svg {...props}>
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" />
          <path d="M9.5 15V9l5 6V9" />
        </svg>
      );
    case 'php':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="12" rx="9.5" ry="5.5" />
          <path d="M7.5 14v-4h1.6a1.2 1.2 0 0 1 0 2.4H7.5M12 10v4M14.5 14v-4h1.6a1.2 1.2 0 0 1 0 2.4h-1.6" />
        </svg>
      );
    case 'laravel':
      return (
        <svg {...props}>
          <path d="M4 7l4-2.3L12 7v4.6l4-2.3 4 2.3V16l-8 4.6L4 16V7z" />
          <path d="M12 11.6V20.6M4 7l8 4.6" />
        </svg>
      );
    case 'csharp':
      return (
        <svg {...props}>
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" />
          <path d="M11 9.5a2.8 2.8 0 1 0 0 5M14.5 9.5v5M16.8 9.5v5M13.5 11.2h4.2M13.5 13.2h4.2" />
        </svg>
      );
    case 'java':
      return (
        <svg {...props}>
          <path d="M6 12h9v4a4.5 4.5 0 0 1-9 0v-4z" />
          <path d="M15 13h2a2 2 0 0 1 0 4h-2" />
          <path d="M9 5c1 1.2-1 2.4 0 3.6M12.5 4.5c1 1.2-1 2.4 0 3.6" />
          <path d="M5 20.5h12" />
        </svg>
      );
    case 'python':
      return (
        <svg {...props}>
          <path d="M12 3c-3 0-3.5 1.3-3.5 2.8V8h6.5v1H7.5C5.2 9 4 10.5 4 13s1.2 3.8 3.2 3.8H9v-2.2c0-1.6 1.2-2.8 2.8-2.8h4.4c1.3 0 2.3-1 2.3-2.3V5.8C18.5 4.2 17 3 12 3z" />
          <path d="M12 21c3 0 3.5-1.3 3.5-2.8V16H9v-1h7.5c2.3 0 3.5-1.5 3.5-4s-1.2-3.8-3.2-3.8H15v2.2c0 1.6-1.2 2.8-2.8 2.8H7.8c-1.3 0-2.3 1-2.3 2.3v3.7C5.5 19.8 7 21 12 21z" />
        </svg>
      );
    case 'database':
    case 'postgres':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
          <path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13" />
          <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
        </svg>
      );
    case 'schema':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="7" height="5" rx="1.2" />
          <rect x="14" y="4" width="7" height="5" rx="1.2" />
          <rect x="8.5" y="15" width="7" height="5" rx="1.2" />
          <path d="M6.5 9v3h11V9M12 12v3" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...props}>
          <path d="M12 3L3 8l9 5 9-5-9-5z" />
          <path d="M3 12.5l9 5 9-5" />
          <path d="M3 17l9 5 9-5" />
        </svg>
      );
    case 'bolt':
    case 'supabase':
      return (
        <svg {...props}>
          <path d="M13 2.5L4.5 13.5H12l-1 8 8.5-11H12l1-8z" />
        </svg>
      );
    case 'github':
      return (
        <svg {...props}>
          <path d="M9 19c-4.5 1.4-4.5-2.3-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );
    case 'git':
      return (
        <svg {...props}>
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="18" cy="6" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <path d="M6 8.2v7.6M18 8.2a6 6 0 0 1-6 6H8.2" />
        </svg>
      );
    case 'code':
    case 'ide':
      return (
        <svg {...props}>
          <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
        </svg>
      );
    case 'postman':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M9 15l6-6M10.5 9H15v4.5" />
        </svg>
      );
    case 'docker':
      return (
        <svg {...props}>
          <path d="M3 13h15.5c.8 0 1.8-.3 2.5-1-.5-1-1.5-1.5-2.5-1.5-.3 0-.6.1-.8.2-.2-1.2-.8-2.2-1.7-2.8-.6.8-.9 1.8-.7 2.8H3z" />
          <path d="M3 13c0 4.2 3.2 7 8 7 5.5 0 9-3 10-7" />
          <path d="M6 10h2.5v2.5H6zM9.5 10H12v2.5H9.5zM13 10h2.5v2.5H13zM9.5 6.8H12v2.5H9.5z" />
        </svg>
      );
    case 'server':
      return (
        <svg {...props}>
          <rect x="3.5" y="4" width="17" height="6.5" rx="1.5" />
          <rect x="3.5" y="13.5" width="17" height="6.5" rx="1.5" />
          <circle cx="7.5" cy="7.2" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="7.5" cy="16.8" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'table':
      return (
        <svg {...props}>
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
          <path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10" />
        </svg>
      );
    case 'terminal':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" rx="2.2" />
          <path d="M7.5 10l3 2.5-3 2.5M12.5 15h4" />
        </svg>
      );
    case 'network':
      return (
        <svg {...props}>
          <circle cx="12" cy="5" r="2.2" />
          <circle cx="5.5" cy="18" r="2.2" />
          <circle cx="18.5" cy="18" r="2.2" />
          <path d="M12 7.2V12m0 0L6.8 16.2M12 12l5.2 4.2" />
        </svg>
      );
    case 'railway':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M6 14.5h12M7.5 11.5h9a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2zM8.5 17h7" />
        </svg>
      );
    case 'vercel':
      return (
        <svg {...props}>
          <path d="M12 4.5L21 19.5H3L12 4.5z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'iot':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.3" />
          <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9.2 9.2 0 0 0 0 13M18.5 5.5a9.2 9.2 0 0 1 0 13" />
        </svg>
      );
    case 'ai':
      return (
        <svg {...props}>
          <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z" />
          <path d="M18.5 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" />
        </svg>
      );
    case 'chip':
      return (
        <svg {...props}>
          <rect x="7" y="7" width="10" height="10" rx="1.8" />
          <path d="M9.5 3.5V7M14.5 3.5V7M9.5 17v3.5M14.5 17v3.5M3.5 9.5H7M3.5 14.5H7M17 9.5h3.5M17 14.5h3.5" />
        </svg>
      );
    case 'arduino':
      return (
        <svg {...props}>
          <path d="M7.5 16a4 4 0 1 1 0-8c2.6 0 4.5 8 9 8a4 4 0 1 0 0-8c-4.5 0-6.4 8-9 8z" />
          <path d="M6.2 12h2.6M15.2 12h2.6M16.5 10.7v2.6" />
        </svg>
      );
    case 'globe':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <ellipse cx="12" cy="12" rx="3.8" ry="8.5" />
          <path d="M3.8 12h16.4" />
        </svg>
      );
    case 'sensor':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
        </svg>
      );
    case 'workflow':
    default:
      return (
        <svg {...props}>
          <rect x="3.5" y="4.5" width="6" height="6" rx="1.2" />
          <rect x="14.5" y="13.5" width="6" height="6" rx="1.2" />
          <path d="M9.5 7.5h5a2 2 0 0 1 2 2v4M14.5 16.5h-5a2 2 0 0 1-2-2v-4" />
        </svg>
      );
  }
}

const PERSONAL_STRENGTHS = [
  {
    name: 'Teamwork',
    description: 'Collaborating reliably with teammates, communicating clearly, and supporting shared project goals.',
  },
  {
    name: 'Logical & Analytical Thinking',
    description: 'Breaking down complex technical problems step-by-step to build structured, practical solutions.',
  },
  {
    name: 'Consistency',
    description: 'Delivering steady, dependable work with strong attention to detail and follow-through.',
  },
  {
    name: 'Integrity',
    description: 'Taking ownership of responsibilities, communicating honestly, and upholding high standards.',
  },
  {
    name: 'Willingness to Learn',
    description: 'Adapting quickly to new technologies, team feedback, and professional engineering workflows.',
  },
];

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openSkill, setOpenSkill] = useState(null);

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const toggleSkill = (name) => {
    setOpenSkill((current) => (current === name ? null : name));
  };

  return (
    <section id="skills" className="section container skills-section">
      <div className="section-intro reveal">
        <p className="eyebrow">03 / CAPABILITIES</p>
        <h2>
          Tools I use to build
          <br />
          <em>and experiment.</em>
        </h2>
        <p>
          A growing set of tools and technologies used to learn, build, and ship practical projects.
        </p>
      </div>

      <div className="skills-filter-bar reveal" role="tablist" aria-label="Filter skills by category">
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === 'all'}
          className={`skills-filter-pill ${activeFilter === 'all' ? 'is-active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          All
        </button>
        {SKILL_CATEGORIES.map((category) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === category.id}
            className={`skills-filter-pill ${activeFilter === category.id ? 'is-active' : ''}`}
            onClick={() => setActiveFilter(category.id)}
            key={category.id}
          >
            {category.shortLabel}
          </button>
        ))}
      </div>

      <div className="skills-groups-stack">
        {visibleCategories.map((category) => (
          <div className="skills-category-block" key={category.id}>
            <div className="skills-category-head">
              <span className="skill-number">{category.number}</span>
              <h3>{category.title}</h3>
              <span className="skills-category-count">{category.skills.length} tools</span>
            </div>
            <div className="skill-cards-grid">
              {category.skills.map((skill) => {
                const isOpen = openSkill === skill.name;
                return (
                  <button
                    type="button"
                    className={`skill-card ${isOpen ? 'is-open' : ''}`}
                    style={{ '--skill-accent': skill.accent }}
                    onClick={() => toggleSkill(skill.name)}
                    onBlur={() => setOpenSkill((current) => (current === skill.name ? null : current))}
                    aria-expanded={isOpen}
                    key={skill.name}
                  >
                    <span className="skill-card-icon">
                      <TechIcon type={skill.icon} />
                    </span>
                    <span className="skill-card-name">{skill.name}</span>
                    <span className="skill-tooltip" role="tooltip">
                      <strong>{skill.name}</strong>
                      <span>{skill.description}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="strengths-bar reveal" aria-label="Personal strengths">
        <span className="strengths-label">PERSONAL STRENGTHS</span>
        <div className="strengths-list">
          {PERSONAL_STRENGTHS.map((strength) => {
            const isOpen = openSkill === `strength:${strength.name}`;
            return (
              <button
                type="button"
                className={`strength-chip ${isOpen ? 'is-open' : ''}`}
                style={{ '--skill-accent': '#78e695' }}
                onClick={() => toggleSkill(`strength:${strength.name}`)}
                onBlur={() =>
                  setOpenSkill((current) =>
                    current === `strength:${strength.name}` ? null : current
                  )
                }
                aria-expanded={isOpen}
                key={strength.name}
              >
                <span>{strength.name}</span>
                <span className="skill-tooltip" role="tooltip">
                  <strong>{strength.name}</strong>
                  <span>{strength.description}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
