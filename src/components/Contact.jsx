import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  ExternalLink,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { profileData } from '../data/portfolioData';
import './Contact.css';

const SUBJECT_OPTIONS = [
  'Internship Opportunity',
  'Data Analytics Role',
  'Software Engineering Role',
  'General Inquiry',
];

const Contact = ({ isBand = false, stepNumber = '06', onCopy, hireSignal }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Internship Opportunity',
    message: '',
  });
  const [submittedDraft, setSubmittedDraft] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (hireSignal > 0) {
      setSubmittedDraft(null);
      setFormData((prev) => ({ ...prev, subject: 'Internship Opportunity' }));
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 350);
    }
  }, [hireSignal]);

  const handleCopyItem = async (id, text, message) => {
    await onCopy(text, message);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFillTemplate = () => {
    setFormData((prev) => ({
      ...prev,
      subject: 'Internship Opportunity',
      message:
        `Hi Mohamad Ikraq,\n\nWe reviewed your portfolio and would like to discuss a 6-month industrial training placement (${profileData.internshipPeriod}) with our team. Let us know when you are available for a brief chat.\n\nBest regards,`,
    }));
  };

  const buildMailtoHref = (draft) => {
    const body = `From: ${draft.name} (${draft.email})\n\n${draft.message}`;
    return `mailto:${profileData.email}?subject=${encodeURIComponent(
      draft.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const buildGmailHref = (draft) => {
    const body = `From: ${draft.name} (${draft.email})\n\n${draft.message}`;
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profileData.email
    )}&su=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const draft = { ...formData };
    setSubmittedDraft(draft);
    window.location.href = buildMailtoHref(draft);
    onCopy(
      profileData.email,
      `Opening mail draft to ${profileData.email} (Gmail Web & copy options ready below)`
    );
  };

  return (
    <section id="contact" className={`section ${isBand ? 'section-band' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{stepNumber} / Get In Touch</span>
          <h2 className="section-title">Let&apos;s Connect</h2>
          <p className="section-subtitle">
            Seeking a 6-month industrial training placement ({profileData.internshipPeriod}) in
            Data Analytics, Data Science, or Software Engineering. Reach out directly below.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="surface-card contact-card-item">
              <div className="contact-card-main">
                <div className="info-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <h4>Email</h4>
                  <a href={`mailto:${profileData.email}`} className="contact-value-link">
                    {profileData.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="copy-mini-btn"
                onClick={() =>
                  handleCopyItem('email', profileData.email, `Email copied: ${profileData.email}`)
                }
                aria-label="Copy email address"
              >
                {copiedId === 'email' ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedId === 'email' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="surface-card contact-card-item">
              <div className="contact-card-main">
                <div className="info-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <h4>Phone / WhatsApp</h4>
                  <a href={profileData.phoneHref} className="contact-value-link">
                    {profileData.phoneDisplay}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="copy-mini-btn"
                onClick={() =>
                  handleCopyItem(
                    'phone',
                    profileData.phoneDisplay,
                    `Phone copied: ${profileData.phoneDisplay}`
                  )
                }
                aria-label="Copy phone number"
              >
                {copiedId === 'phone' ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedId === 'phone' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="surface-card interactive-card contact-card-item"
            >
              <div className="contact-card-main">
                <div className="info-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17A5.3 5.3 0 0 0 19 4.5a5.3 5.3 0 0 0-.1-3.5s-1.4-.4-4.5 2.5a14.2 14.2 0 0 0-8 0C3.3 1 1.9 1.4 1.9 1.4A5.3 5.3 0 0 0 1.8 4.9a5.3 5.3 0 0 0-1.5 3.3c0 5.77 3.35 6.79 6.5 7.17A4.8 4.8 0 0 0 5.8 18v4" />
                  </svg>
                </div>
                <div>
                  <h4>GitHub</h4>
                  <span className="contact-value-link">{profileData.githubHandle}</span>
                </div>
              </div>
              <span className="external-hint">
                Open <ExternalLink size={14} />
              </span>
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Kluang,+Johor,+Malaysia"
              target="_blank"
              rel="noreferrer"
              className="surface-card interactive-card contact-card-item"
            >
              <div className="contact-card-main">
                <div className="info-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4>Location</h4>
                  <span className="contact-value-link">{profileData.location}</span>
                </div>
              </div>
              <span className="external-hint">
                Map <ExternalLink size={14} />
              </span>
            </a>
          </div>

          <div className="surface-card contact-form-container">
            {submittedDraft ? (
              <div className="draft-confirmation">
                <div className="draft-badge">
                  <Check size={16} /> Email Draft Prepared
                </div>
                <h3>Send to {profileData.email}</h3>
                <p className="draft-desc">
                  Your default mail app was triggered. If your browser does not have a desktop mail
                  client configured, choose any instant option below:
                </p>

                <div className="draft-preview-box">
                  <div className="draft-meta">
                    <span>
                      <strong>Subject:</strong> {submittedDraft.subject}
                    </span>
                    <span>
                      <strong>From:</strong> {submittedDraft.name} ({submittedDraft.email})
                    </span>
                  </div>
                  <p>{submittedDraft.message}</p>
                </div>

                <div className="draft-actions">
                  <a
                    href={buildGmailHref(submittedDraft)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    Open in Gmail Web <ExternalLink size={16} />
                  </a>
                  <a href={buildMailtoHref(submittedDraft)} className="btn btn-outline">
                    Open Default Mail App <Mail size={16} />
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() =>
                      handleCopyItem(
                        'full-msg',
                        `To: ${profileData.email}\nSubject: ${submittedDraft.subject}\nFrom: ${submittedDraft.name} (${submittedDraft.email})\n\n${submittedDraft.message}`,
                        'Full email message copied to clipboard'
                      )
                    }
                  >
                    {copiedId === 'full-msg' ? <Check size={16} /> : <Copy size={16} />}
                    {copiedId === 'full-msg' ? 'Message Copied' : 'Copy Full Message'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => {
                      setSubmittedDraft(null);
                      setFormData({
                        name: '',
                        email: '',
                        subject: 'Internship Opportunity',
                        message: '',
                      });
                    }}
                  >
                    <RotateCcw size={15} /> Compose Another
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row-two">
                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>
                    <input
                      ref={nameInputRef}
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Recruiter / Hiring Manager"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Your Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="name@company.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Subject</label>
                  <div className="subject-pills" role="radiogroup" aria-label="Email subject">
                    {SUBJECT_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={formData.subject === option}
                        className={`subject-pill ${formData.subject === option ? 'active' : ''}`}
                        onClick={() => setFormData((prev) => ({ ...prev, subject: option }))}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <div className="label-row">
                    <label htmlFor="message">Message</label>
                    <button
                      type="button"
                      className="template-fill-btn"
                      onClick={handleFillTemplate}
                    >
                      <Sparkles size={13} /> Use Internship Template
                    </button>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Hi Mohamad Ikraq, we have an internship opening for Data Analytics / Software Engineering..."
                  />
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                  Compose Email to {profileData.email} <Send size={17} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
