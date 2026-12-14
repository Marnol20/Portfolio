import React from 'react';
import projects from '../data/projects';

export default function Projects(){
  return (
    <section id="projects" className="section-shell">
      <div className="section-heading"><div><span className="section-kicker">SELECTED WORK</span><h2>Built with intent<span>.</span></h2></div><span className="section-index">01 / 03</span></div>
      <div className="project-grid">
        {projects.map(p => (
          <article className="project-card" key={p.id}>
            <div className="card-glow" />
            <span className="project-number">0{p.id}</span>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="project-footer"><span>{p.tech?.join('  ·  ')}</span>{p.link && <a href={p.link} target="_blank" rel="noreferrer">View ↗</a>}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
