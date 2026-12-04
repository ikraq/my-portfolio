import React, { useEffect } from 'react';
import { X, Printer, Copy, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';
import {
  profileData,
  educationData,
  certificationsData,
  flagshipProject,
  experienceData,
} from '../data/portfolioData';
import './ResumeModal.css';

const ResumeModal = ({ isOpen, onClose, onCopy }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="resume-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="resume-modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-actions">
          <span className="resume-modal-badge">Structured CV Preview</span>
          <div className="resume-modal-btns">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => onCopy(profileData.email, 'Email copied: ' + profileData.email)}
            >
              <Copy size={15} /> Copy Email
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => window.print()}
            >
              <Printer size={15} /> Print / Save PDF
            </button>
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close Resume Preview"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <article className="resume-document">
          <header className="resume-doc-header">
            <h2 id="resume-modal-title">{profileData.fullName}</h2>
            <p className="resume-doc-role">{profileData.headline}</p>
            <div className="resume-doc-contact">
              <span><MapPin size={13} /> {profileData.location}</span>
              <span><Mail size={13} /> {profileData.email}</span>
              <span><Phone size={13} /> {profileData.phoneDisplay}</span>
              <a href={profileData.githubUrl} target="_blank" rel="noreferrer">
                <ExternalLink size={13} /> {profileData.githubHandle}
              </a>
            </div>
            <div className="resume-doc-availability">
              Seeking {profileData.internshipDuration}: <strong>{profileData.internshipPeriod}</strong>
            </div>
          </header>

          <section className="resume-doc-section">
            <h3>Summary</h3>
            <p>{profileData.summary}</p>
          </section>

          <section className="resume-doc-section">
            <h3>Education</h3>
            {educationData.map((edu) => (
              <div className="resume-entry" key={edu.id}>
                <div className="resume-entry-top">
                  <strong>{edu.degree}</strong>
                  <span>{edu.period}</span>
                </div>
                <div className="resume-entry-sub">
                  <span>{edu.school}</span>
                  <span>CGPA: {edu.gpa} / {edu.scale}</span>
                </div>
              </div>
            ))}
          </section>

          <section className="resume-doc-section">
            <h3>Final Year Project</h3>
            <div className="resume-entry">
              <div className="resume-entry-top">
                <strong>{flagshipProject.title}</strong>
                <span>{flagshipProject.role}</span>
              </div>
              <p className="resume-project-summary">{flagshipProject.summary}</p>
              <ul className="resume-bullets">
                {flagshipProject.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="resume-doc-section">
            <h3>Professional Experience</h3>
            {experienceData.map((exp) => (
              <div className="resume-entry" key={exp.id}>
                <div className="resume-entry-top">
                  <strong>{exp.title} — {exp.company}</strong>
                  <span>{exp.period}</span>
                </div>
                <ul className="resume-bullets">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-doc-section">
            <h3>Certifications &amp; Languages</h3>
            <div className="resume-certs-inline">
              {certificationsData.map((c) => (
                <span key={c.id} className="resume-pill">{c.title}</span>
              ))}
              <span className="resume-pill">Languages: English, Malay</span>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};

export default ResumeModal;
