import React, { useEffect, useState } from 'react';
import portrait from './assets/images/marnol-jay-tolo.png';

const projects = [
  {
    title: 'TuloClicks',
    description: 'An event and conference management system built to simplify planning, coordination, and attendee workflows.',
    stack: ['React', 'Node.js'],
    github: 'https://github.com/Marnol20/TuloClicks',
    featured: true,
  },
  {
    title: 'AquaGas',
    description: 'An AI-IoT mobile application for gas monitoring and safety, with organic-waste tracking, biogas monitoring, AI analysis, and early-warning alerts.',
    stack: ['React', 'Express'],
    github: 'https://github.com/ZildjianFreudPino/aquagas-ai-iot',
  },
  {
    title: 'Alumni System',
    description: 'A centralized platform for alumni records, communication, and engagement.',
    stack: ['Laravel', 'MySQL'],
    github: 'https://github.com/Marnol20/APPSDEV-BOOKMONITORING',
  },
  {
    title: 'SmartAssist',
    description: 'An idea, not yet built. A focused AI API concept for task management, scheduling, productivity, and role-related support.',
    stack: ['AI API', 'Productivity'],
  },
];

const skills = {
  Frontend: ['HTML', 'CSS', 'JavaScript', 'React', 'Figma'],
  'Backend & Database': ['Node.js', 'PHP', 'Laravel', 'C#', 'Java', 'Python', 'MySQL'],
  'Tools & Deployment': ['GitHub', 'IoT', 'AI', 'Railway', 'Vercel'],
};

function Icon({ name, size = 18 }) {
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    github: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.7-1.6 6.7-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.2.5S18 0 15 2.1a13.4 13.4 0 0 0-7 0C5 0 3.8.5 3.8.5A5 5 0 0 0 3.7 4 5.4 5.4 0 0 0 2.3 7.5c0 5.4 3.4 6.6 6.7 7A4.8 4.8 0 0 0 8 18v4" /><path d="M8 19c-4.5 2-5-2-7-2" /></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></>,
    mail: <><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.5 5.5a2.8 2.8 0 0 1-3 0L2 7" /></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

export default function Portfolio() {
  const [backendStatus, setBackendStatus] = useState('Checking backend...');

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL || ''}/api/health`)
      .then((response) => {
        if (!response.ok) throw new Error('Health check failed');
        return response.json();
      })
      .then((data) => setBackendStatus(data.message))
      .catch(() => setBackendStatus('Backend is unavailable'));
  }, []);

  return (
    <div className="min-h-screen bg-[#090b10] text-slate-100 selection:bg-emerald-300 selection:text-slate-950">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#090b10]/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-xl font-black tracking-tight">MJT<span className="text-emerald-300">.</span></a>
          <div className="hidden items-center gap-7 text-sm text-slate-400 sm:flex">
            <a className="transition hover:text-emerald-300" href="#projects">Projects</a>
            <a className="transition hover:text-emerald-300" href="#skills">Skills</a>
            <a className="transition hover:text-emerald-300" href="#contact">Contact</a>
          </div>
          <a href="#contact" className="rounded-full border border-emerald-300/30 px-3 py-1.5 text-xs text-emerald-200 transition hover:bg-emerald-300 hover:text-slate-950">Available for Hire</a>
        </nav>
      </header>

      <main id="home" className="mx-auto max-w-6xl px-6 pt-36">
        <section className="grid items-center gap-12 pb-28 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[.28em] text-indigo-300">BSIT Student &amp; Developer</p>
            <h1 className="max-w-3xl text-5xl font-black leading-[.98] tracking-[-.06em] sm:text-7xl">I build systems that <span className="text-emerald-300">solve real problems.</span></h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">BSIT student at University of Cebu Lapu-Lapu Mandaue, interested in development, UI/UX, AI, databases, and IoT.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-emerald-200">View Projects <Icon name="arrow" size={16} /></a>
              <a href="mailto:tolo.marnoljay.2@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:border-emerald-300/60">Let&apos;s Connect</a>
            </div>
            <div className="mt-8 flex items-center gap-4 text-slate-400">
              <a aria-label="GitHub" className="transition hover:text-emerald-300" href="https://github.com/Marnol20" target="_blank" rel="noreferrer"><Icon name="github" /></a>
              <a aria-label="LinkedIn" className="transition hover:text-emerald-300" href="https://www.linkedin.com/in/marnol-jay-tolo-309ab62a0" target="_blank" rel="noreferrer"><Icon name="linkedin" /></a>
              <a aria-label="Email" className="transition hover:text-emerald-300" href="mailto:tolo.marnoljay.2@gmail.com"><Icon name="mail" /></a>
              <span className="ml-2 border-l border-white/10 pl-4 text-xs text-slate-500">{backendStatus}</span>
            </div>
          </div>
          <div className="relative mx-auto">
            <div className="absolute -inset-10 rounded-full bg-indigo-500/10 blur-3xl" />
            <div className="relative rounded-[2rem] border border-emerald-300/30 bg-white/[.03] p-3 shadow-2xl shadow-black/40 transition duration-500 hover:-translate-y-2 hover:rotate-2 hover:border-emerald-300/70">
              <img className="aspect-[4/5] w-64 rounded-[1.5rem] object-cover object-top grayscale-[.15] transition duration-500 hover:scale-[1.03] hover:grayscale-0 sm:w-72" src={portrait} alt="Marnol Jay Tolo" />
              <div className="absolute -bottom-4 -left-4 rounded-full border border-emerald-300/30 bg-[#10151c] px-4 py-2 text-xs text-emerald-200">Available for Hire</div>
            </div>
          </div>
        </section>

        <section id="projects" className="border-t border-white/10 py-24">
          <div className="mb-10 flex items-end justify-between"><div><p className="text-xs uppercase tracking-[.25em] text-indigo-300">Selected work</p><h2 className="mt-3 text-4xl font-black tracking-tight">Built with purpose<span className="text-emerald-300">.</span></h2></div><span className="text-xs text-slate-500">01 / 04</span></div>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <article className={`group rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 ${project.featured ? 'border-emerald-300/60 bg-emerald-300/[.05]' : 'border-white/10 bg-white/[.025] hover:border-indigo-300/50'}`} key={project.title}>
                <div className="mb-10 flex items-center justify-between"><span className="text-xs text-emerald-300">0{projects.indexOf(project) + 1}</span>{project.featured && <span className="rounded-full border border-emerald-300/30 px-2 py-1 text-[10px] uppercase tracking-widest text-emerald-200">Featured</span>}</div>
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="mt-3 min-h-20 leading-7 text-slate-400">{project.description}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5"><div className="flex flex-wrap gap-2">{project.stack.map((item) => <span className="rounded-full bg-white/[.06] px-3 py-1 text-xs text-slate-300" key={item}>{item}</span>)}</div>{project.github && <a className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:text-emerald-200" href={project.github} target="_blank" rel="noreferrer">GitHub <Icon name="arrow" size={14} /></a>}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="border-t border-white/10 py-24">
          <p className="text-xs uppercase tracking-[.25em] text-indigo-300">Toolkit</p><h2 className="mt-3 text-4xl font-black tracking-tight">Skills<span className="text-emerald-300">.</span></h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">{Object.entries(skills).map(([group, items]) => <div className="rounded-2xl border border-white/10 bg-white/[.025] p-6" key={group}><h3 className="font-bold text-emerald-200">{group}</h3><ul className="mt-5 space-y-3 text-sm text-slate-400">{items.map((skill) => <li className="flex items-center gap-2" key={skill}><span className="h-1.5 w-1.5 rounded-full bg-indigo-300" />{skill}</li>)}</ul></div>)}</div>
        </section>
      </main>

      <footer id="contact" className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="text-xs uppercase tracking-[.25em] text-indigo-300">Let&apos;s build something</p><a className="mt-3 block text-2xl font-bold transition hover:text-emerald-300" href="mailto:tolo.marnoljay.2@gmail.com">tolo.marnoljay.2@gmail.com</a></div>
          <div className="flex gap-5 text-sm text-slate-400"><a className="hover:text-emerald-300" href="https://github.com/Marnol20" target="_blank" rel="noreferrer">GitHub</a><a className="hover:text-emerald-300" href="https://www.linkedin.com/in/marnol-jay-tolo-309ab62a0" target="_blank" rel="noreferrer">LinkedIn</a></div>
        </div>
        <div className="border-t border-white/10 px-6 py-5 text-center text-xs text-slate-500">© {new Date().getFullYear()} MJT. Built with purpose.</div>
      </footer>
    </div>
  );
}
