import React from 'react';

const skillList = ['JavaScript', 'React', 'Node.js', 'Express', 'HTML', 'CSS'];

export default function Skills(){
  return (
    <section id="skills" style={{padding:'2rem 1rem', maxWidth:900, margin:'0 auto'}}>
      <h2>Skills</h2>
      <ul style={{display:'flex', gap:'1rem', flexWrap:'wrap', listStyle:'none', padding:0}}>
        {skillList.map(s => (
          <li key={s} style={{padding:'0.5rem 1rem', background:'#f1f1f1', borderRadius:6}}>{s}</li>
        ))}
      </ul>
    </section>
  );
}
