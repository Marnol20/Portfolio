import React from 'react';
import portrait from '../assets/images/marnol-jay-tolo.png';

export default function Hero(){
  return (
    <section id="home" className="hero section-shell">
      <div className="eyebrow"><span className="eyebrow-line" /> BSIT STUDENT &amp; DEVELOPER <span className="eyebrow-line" /></div>
      <h1>I build systems that <span>solve real problems.</span></h1>
      <p className="hero-copy">A BSIT student focused on practical software, thoughtful interfaces, and technology that makes everyday work better.</p>
      <div className="hero-portrait-wrap">
        <div className="portrait-ring portrait-ring-one" />
        <div className="portrait-ring portrait-ring-two" />
        <div className="hero-portrait">
          <img src={portrait} alt="Marnol Jay Tolo" />
          <span className="portrait-shine" />
        </div>
      </div>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects">View My Work <span>↗</span></a>
        <a className="button button-quiet" href="#contact">Let's Connect</a>
      </div>
      <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
    </section>
  );
}
