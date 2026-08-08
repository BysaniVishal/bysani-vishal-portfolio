import React from 'react';
import { Calendar } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="section scroll-animate">
      <div className="section-header">
        <span className="section-eyebrow">Experience</span>
        <h2 className="section-title">Where I've worked</h2>
      </div>

      <div className="timeline">
        <div className="timeline-item">
          <span className="timeline-dot" aria-hidden="true" />
          <div className="card timeline-content">
            <div className="timeline-role">Associate Software Engineer Intern</div>
            <div className="timeline-org">Accenture</div>
            <div className="timeline-meta">
              <span>
                <Calendar size={14} aria-hidden="true" /> Current
              </span>
            </div>
            <ul className="timeline-list">
              <li>
                Gained hands-on experience with SAP SuccessFactors, SAP CPI (Integration Suite),
                and SAP BTP while working on enterprise HR workflows, API integrations,
                monitoring, and troubleshooting.
              </li>
              <li>
                Assisted in enhancing Python code for an UPSERT Work Schedule integration by
                correcting JSON payloads, authentication flow, and update/insert logic for SAP
                SuccessFactors APIs.
              </li>
              <li>
                Debugged enterprise integration issues by identifying API failures, correcting
                endpoint URLs, improving error handling, and resolving function invocation issues
                to ensure successful API execution.
              </li>
            </ul>
            <div className="timeline-tags">
              <span className="tag">SAP SuccessFactors</span>
              <span className="tag">SAP CPI</span>
              <span className="tag">SAP BTP</span>
              <span className="tag">Python</span>
              <span className="tag">REST APIs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
