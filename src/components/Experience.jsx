import React from 'react';
import { Briefcase, MapPin, Calendar, FileText, ArrowRight, CheckCircle2, Globe } from 'lucide-react';
import { experienceData, profileData } from '../data/portfolioData';
import './Experience.css';

const Experience = ({ isBand = true, stepNumber = '05', onOpenResume, onHireClick }) => {
  return (
    <section id="experience" className={`section ${isBand ? 'section-band' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{stepNumber} / Industry Exposure</span>
          <h2 className="section-title">Experience &amp; Readiness</h2>
          <p className="section-subtitle">
            Hands-on university database and operations internship paired with full readiness for a
            6-month industrial training placement.
          </p>
        </div>

        <div className="experience-layout">
          {experienceData.map((exp) => (
            <article className="surface-card exp-card-main" key={exp.id}>
              <div className="exp-top-row">
                <div className="exp-icon-badge">
                  <Briefcase size={22} />
                </div>
                <div className="exp-meta-group">
                  <span className="mono-tag">
                    <Calendar size={13} /> {exp.period}
                  </span>
                  <span className="mono-tag">
                    <MapPin size={13} /> {exp.location}
                  </span>
                </div>
              </div>

              <span className="exp-type-label">{exp.type}</span>
              <h3 className="exp-title">{exp.title}</h3>
              <h4 className="exp-company">{exp.company}</h4>

              <ul className="exp-highlights">
                {exp.highlights.map((desc, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} />
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>

              <div className="exp-tags">
                {exp.tags.map((tag) => (
                  <span className="mono-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}

          <aside className="surface-card readiness-card">
            <div className="readiness-pill">
              <span className="badge-dot" /> Available for Industrial Training
            </div>

            <h3>Next Target Role (2026–2027)</h3>
            <p className="readiness-desc">
              Actively looking for a <strong>{profileData.internshipDuration}</strong> placement from{' '}
              <strong>{profileData.internshipPeriod}</strong> in Data Analytics, Data Science, or
              Software Engineering teams.
            </p>

            <div className="readiness-facts">
              <div className="fact-item">
                <span>Degree</span>
                <strong>B.CS Software Engineering (UTHM)</strong>
              </div>
              <div className="fact-item">
                <span>Core Documentation</span>
                <strong>SRS, UML Diagrams, ERD &amp; Testing Reports</strong>
              </div>
              <div className="fact-item">
                <span>
                  <Globe size={13} /> Languages
                </span>
                <strong>English &amp; Malay (Fluent)</strong>
              </div>
            </div>

            <div className="readiness-actions">
              <button type="button" onClick={onHireClick} className="btn btn-primary">
                Discuss Internship Role <ArrowRight size={16} />
              </button>
              <button type="button" onClick={onOpenResume} className="btn btn-outline">
                <FileText size={16} /> View Printable Resume
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Experience;
