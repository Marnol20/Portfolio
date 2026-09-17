import React from 'react';
import projects from '../data/projects';

export default function Projects(){
  return (
    <section id="projects" style={{padding:'2rem 1rem', maxWidth:900, margin:'0 auto'}}>
      <h2>Projects</h2>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:16}}>
        {projects.map(p => (
          <article key={p.id} style={{padding:12, border:'1px solid #eaeaea', borderRadius:6}}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            {p.link && <a href={p.link} target="_blank" rel="noreferrer">View</a>}
          </article>
        ))}
      </div>
    </section>
  );
}
