import React from 'react';
import { Phone, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons';
import HalftoneField from './HalftoneField';

const LINKS = [
  { href: 'tel:+919000135260', icon: Phone, label: '9000135260' },
  { href: 'https://linkedin.com/in/bysani-vishal', icon: LinkedinIcon, label: 'LinkedIn' },
  { href: 'https://github.com/BysaniVishal', icon: GithubIcon, label: 'GitHub' },
  { href: 'https://leetcode.com/u/UXOsJSUv4b/', icon: Code2, label: 'LeetCode' },
];

const Contact = () => {
  return (
    <section id="contact" className="band band-cobalt contact">
      <HalftoneField quiet={[0.42, 0.55, 0.55, 0.5]} />

      <div className="section-label rise">
        <span className="section-number" aria-hidden="true">
          06
        </span>
        Contact
      </div>
      <h2 className="contact-title reveal-lines">Let's Build Something Great Together.</h2>

      <div className="contact-body">
        <p className="rise">
          I'm open to software engineering internships and full-stack opportunities. The fastest
          way to reach me is email.
        </p>
        <a href="mailto:bysanivishal1005@gmail.com" className="contact-email rise">
          bysanivishal1005@gmail.com
        </a>
        <ul className="contact-links rise">
          {LINKS.map(({ href, icon: Icon, label }) => (
            <li key={label}>
              <a
                href={href}
                className="btn btn-line magnetic"
                {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                <Icon size={18} aria-hidden="true" /> {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
