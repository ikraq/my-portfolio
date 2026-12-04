import React, { useState } from 'react';
import { GraduationCap, Award, CheckCircle2, Sparkles } from 'lucide-react';
import { educationData, certificationsData } from '../data/portfolioData';
import './Education.css';

const Education = ({ isBand = true, stepNumber = '01' }) => {
  const [selectedCertId, setSelectedCertId] = useState(certificationsData[0].id);
  const activeCert =
    certificationsData.find((c) => c.id === selectedCertId) || certificationsData[0];

  return (
    <section id="education" className={`section ${isBand ? 'section-band' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{stepNumber} / Academic Foundation</span>
          <h2 className="section-title">Education &amp; Certifications</h2>
          <p className="section-subtitle">
            Computer Science training spanning UiTM and UTHM, paired with industry certifications in
            SAS analytics, data literacy, networking, and cloud computing.
          </p>
        </div>

        <div className="education-grid">
          <div className="education-column">
            <h3 className="column-title">Academic Degrees</h3>
            <div className="edu-cards">
              {educationData.map((edu) => {
                const gpaPercent = Math.min(100, (parseFloat(edu.gpa) / 4.0) * 100);
                return (
                  <article className="surface-card edu-card" key={edu.id}>
                    <div className="edu-card-top">
                      <div className="edu-icon-wrap">
                        <GraduationCap size={22} />
                      </div>
                      <div className="edu-meta-badges">
                        <span className="mono-tag">{edu.period}</span>
                        <span className="edu-status-pill">{edu.status}</span>
                      </div>
                    </div>

                    <h4 className="degree">{edu.degree}</h4>
                    <p className="school">{edu.school}</p>

                    <div className="edu-gpa-box">
                      <div className="edu-gpa-row">
                        <span>Current CGPA</span>
                        <strong>
                          {edu.gpa} <small>/ {edu.scale}</small>
                        </strong>
                      </div>
                      <div className="edu-gpa-track" aria-hidden="true">
                        <div className="edu-gpa-fill" style={{ width: `${gpaPercent}%` }} />
                      </div>
                    </div>

                    <ul className="edu-focus-list">
                      {edu.focusAreas.map((area) => (
                        <li key={area}>
                          <CheckCircle2 size={15} />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="certifications-column">
            <h3 className="column-title">Verified Certifications</h3>
            <div className="surface-card certs-explorer">
              <p className="certs-helper">
                Select any certification below to inspect domain competencies:
              </p>

              <div className="certs-selector" role="tablist" aria-label="Certifications">
                {certificationsData.map((cert) => {
                  const isActive = cert.id === activeCert.id;
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`cert-pill-btn ${isActive ? 'active' : ''}`}
                      onClick={() => setSelectedCertId(cert.id)}
                    >
                      <Award size={16} className="cert-btn-icon" />
                      <span className="cert-btn-title">{cert.title}</span>
                      <span className="cert-btn-domain">{cert.domain}</span>
                    </button>
                  );
                })}
              </div>

              <div className="cert-detail-panel" role="tabpanel">
                <div className="cert-detail-header">
                  <Sparkles size={16} />
                  <span>{activeCert.domain}</span>
                </div>
                <h4>{activeCert.title}</h4>
                <p>{activeCert.summary}</p>
                <div className="cert-skills-tags">
                  {activeCert.skillsApplied.map((skill) => (
                    <span className="mono-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
