import React from 'react';

const skillGroups = [
  {
    label: 'Technical skills',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'PHP', 'Laravel', 'C#', 'Java', 'Python', 'MySQL', 'Figma', 'GitHub', 'IoT', 'AI', 'Railway', 'Vercel'],
  },
  {
    label: 'Soft skills',
    items: ['Teamwork', 'Consistency', 'Integrity'],
  },
];

export default function Skills(){
  return (
    <section id="skills" className="section-shell">
      <h2>Skills</h2>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.label}>
            <span className="skill-group-label">{group.label}</span>
            <ul className="skill-list">
              {group.items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
