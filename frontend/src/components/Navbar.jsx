import React from 'react';

export default function Navbar() {
  return (
    <nav style={{padding: '1rem', background: '#20232a', color:'#fff'}}>
      <div style={{maxWidth: 900, margin: '0 auto', display: 'flex', justifyContent: 'space-between'}}>
        <div style={{fontWeight: 'bold'}}>My Portfolio</div>
        <div style={{display:'flex', gap: '1rem'}}>
          <a href="#home" style={{color:'#61dafb'}}>Home</a>
          <a href="#projects" style={{color:'#61dafb'}}>Projects</a>
          <a href="#about" style={{color:'#61dafb'}}>About</a>
          <a href="#contact" style={{color:'#61dafb'}}>Contact</a>
        </div>
      </div>
    </nav>
  );
}
