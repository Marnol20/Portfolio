import React from 'react';

export default function Contact(){
  return (
    <section id="contact" className="section-shell contact-section">
      <h2>Let's build something.</h2>
      <p>
        <a className="contact-link" data-tooltip="tolo.marnoljay.2@gmail.com" href="mailto:tolo.marnoljay.2@gmail.com">Email</a>
        <span> · </span>
        <a className="contact-link" data-tooltip="github.com/Marnol20" href="https://github.com/Marnol20" target="_blank" rel="noreferrer">GitHub</a>
        <span> · </span>
        <a className="contact-link" data-tooltip="linkedin.com/in/marnol-jay-tolo-309ab62a0" href="https://www.linkedin.com/in/marnol-jay-tolo-309ab62a0" target="_blank" rel="noreferrer">LinkedIn</a>
      </p>
    </section>
  );
}
