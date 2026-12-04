import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  MapPin,
  Send,
  Copy,
  Check,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Clock,
  MessageSquare,
  Eye,
  Edit3,
} from 'lucide-react';
import { profileData } from '../data/portfolioData';
import './Contact.css';

const SUBJECT_OPTIONS = [
  { id: 'Internship Opportunity', short: 'Internship' },
  { id: 'Data Analytics Role', short: 'Data Analytics' },
  { id: 'Software Engineering Role', short: 'Software Eng' },
  { id: 'General Inquiry', short: 'General' },
];

const INTERNSHIP_PHASES = [
  {
    id: 'phase-1',
    span: 'Aug – Sep 2026',
    title: 'Phase 1 · Onboarding & Data Systems',
    detail: 'Ramp up on codebase architecture, SQL pipelines, and team standards.',
  },
  {
    id: 'phase-2',
    span: 'Oct – Nov 2026',
    title: 'Phase 2 · Production Delivery & Analytics',
    detail: 'Ship tested software features, data cleaning flows, and KPI dashboards.',
  },
  {
    id: 'phase-3',
    span: 'Dec 2026 – Jan 2027',
    title: 'Phase 3 · Optimization & Handover',
    detail: 'Complete SRS/UML documentation, edge-case hardening, and UTHM evaluation.',
  },
];

function getMalaysiaTimeString() {
  try {
    return new Intl.DateTimeFormat('en-MY', {
      timeZone: 'Asia/Kuala_Lumpur',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'MYT (UTC+8)';
  }
}

const Contact = ({ isBand = false, stepNumber = '06', onCopy, hireSignal }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Internship Opportunity',
    message: '',
  });
  const [activePhaseId, setActivePhaseId] = useState(INTERNSHIP_PHASES[0].id);
  const [composerTab, setComposerTab] = useState('write');
  const [submittedDraft, setSubmittedDraft] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [malaysiaTime, setMalaysiaTime] = useState(getMalaysiaTimeString);
  const nameInputRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setMalaysiaTime(getMalaysiaTimeString()), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (hireSignal > 0) {
      setSubmittedDraft(null);
      setComposerTab('write');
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

  const handleInsertStarterNote = () => {
    const senderGreet = formData.name ? `Best regards,\n${formData.name}` : 'Best regards,';
    const text =
      formData.subject === 'General Inquiry'
        ? `Hi Mohamad Ikraq,\n\nI visited your portfolio and would like to connect regarding a collaboration or engineering opportunity.\n\n${senderGreet}`
        : `Hi Mohamad Ikraq,\n\nWe reviewed your portfolio and would like to discuss a 6-month ${formData.subject} (${profileData.internshipPeriod}) with our team. When are you available for a quick intro call?\n\n${senderGreet}`;
    setFormData((prev) => ({ ...prev, message: text }));
    setComposerTab('write');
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

  const buildWhatsAppHref = (draft) => {
    const text = draft
      ? `[${draft.subject}] Hi Ikraq, I'm ${draft.name} (${draft.email}). ${draft.message}`
      : `Hi Mohamad Ikraq, I saw your portfolio and would like to connect regarding a ${formData.subject}.`;
    return `https://wa.me/60172728387?text=${encodeURIComponent(text)}`;
  };

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
  const isReadyToDispatch =
    formData.name.trim().length > 0 && isEmailValid && formData.message.trim().length > 5;

  const handleSubmit = (e) => {
    e.preventDefault();
    const draft = { ...formData };
    setSubmittedDraft(draft);
    window.location.href = buildMailtoHref(draft);
    onCopy(
      profileData.email,
      `Message prepared for ${profileData.email} — Gmail, WhatsApp & copy actions ready`
    );
  };

  const activePhase =
    INTERNSHIP_PHASES.find((p) => p.id === activePhaseId) || INTERNSHIP_PHASES[0];

  return (
    <section id="contact" className={`section ${isBand ? 'section-band' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{stepNumber} / Direct Dispatch</span>
          <h2 className="section-title">Let&apos;s Connect</h2>
          <p className="section-subtitle">
            Available for a 6-month industrial training placement ({profileData.internshipPeriod})
            in Data Analytics, Data Science, or Software Engineering.
          </p>
        </div>

        <div className="contact-clean-grid">
          {/* Left Column: Calm Editorial Intro + Clean Unified Channel List */}
          <div className="contact-left-col">
            <div className="availability-header-block">
              <div className="availability-meta-row">
                <span className="radar-live-badge">
                  <span className="badge-dot" /> Available Aug 2026 – Jan 2027
                </span>
                <span className="radar-clock">
                  <Clock size={13} /> {malaysiaTime} MYT
                </span>
              </div>

              <div className="phase-switcher" role="tablist" aria-label="Internship milestones">
                {INTERNSHIP_PHASES.map((phase) => (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={activePhase.id === phase.id}
                    className={`phase-tab ${activePhase.id === phase.id ? 'active' : ''}`}
                    onClick={() => setActivePhaseId(phase.id)}
                  >
                    {phase.span}
                  </button>
                ))}
              </div>

              <div className="phase-summary" role="tabpanel">
                <strong>{activePhase.title}</strong>
                <p>{activePhase.detail}</p>
              </div>
            </div>

            <div className="surface-card channels-unified-card">
              <div className="channel-row">
                <div className="channel-left">
                  <Mail size={17} className="channel-icon" />
                  <div>
                    <span className="channel-label">Email</span>
                    <a href={`mailto:${profileData.email}`} className="channel-value">
                      {profileData.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="channel-action-btn"
                  onClick={() =>
                    handleCopyItem('email', profileData.email, `Email copied: ${profileData.email}`)
                  }
                  aria-label="Copy email address"
                >
                  {copiedId === 'email' ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedId === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="channel-row">
                <div className="channel-left">
                  <MessageSquare size={17} className="channel-icon channel-icon-emerald" />
                  <div>
                    <span className="channel-label">Phone / WhatsApp</span>
                    <a href={profileData.phoneHref} className="channel-value">
                      {profileData.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="channel-actions-pair">
                  <button
                    type="button"
                    className="channel-action-icon"
                    onClick={() =>
                      handleCopyItem(
                        'phone',
                        profileData.phoneDisplay,
                        `Phone copied: ${profileData.phoneDisplay}`
                      )
                    }
                    aria-label="Copy phone number"
                    title="Copy phone number"
                  >
                    {copiedId === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                  <a
                    href={buildWhatsAppHref(null)}
                    target="_blank"
                    rel="noreferrer"
                    className="channel-action-btn"
                  >
                    <span>WhatsApp</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              <div className="channel-row">
                <div className="channel-left">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="channel-icon"
                    aria-hidden="true"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17A5.3 5.3 0 0 0 19 4.5a5.3 5.3 0 0 0-.1-3.5s-1.4-.4-4.5 2.5a14.2 14.2 0 0 0-8 0C3.3 1 1.9 1.4 1.9 1.4A5.3 5.3 0 0 0 1.8 4.9a5.3 5.3 0 0 0-1.5 3.3c0 5.77 3.35 6.79 6.5 7.17A4.8 4.8 0 0 0 5.8 18v4" />
                  </svg>
                  <div>
                    <span className="channel-label">GitHub</span>
                    <a
                      href={profileData.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="channel-value"
                    >
                      {profileData.githubHandle}
                    </a>
                  </div>
                </div>
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="channel-action-btn"
                >
                  <span>Profile</span>
                  <ExternalLink size={13} />
                </a>
              </div>

              <div className="channel-row">
                <div className="channel-left">
                  <MapPin size={17} className="channel-icon" />
                  <div>
                    <span className="channel-label">Location</span>
                    <span className="channel-value">Kluang / Batu Pahat, Johor</span>
                  </div>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Kluang,+Johor,+Malaysia"
                  target="_blank"
                  rel="noreferrer"
                  className="channel-action-btn"
                >
                  <span>Map</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Minimalist Composer + Envelope Preview */}
          <div className="surface-card contact-composer-card">
            <div className="composer-topbar">
              <div className="composer-route">
                <span className={`route-dot ${isReadyToDispatch || submittedDraft ? 'ready' : ''}`} />
                <span>To: {profileData.email}</span>
              </div>

              {!submittedDraft && (
                <div className="composer-mode-tabs" role="tablist" aria-label="Composer mode">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={composerTab === 'write'}
                    className={`composer-tab ${composerTab === 'write' ? 'active' : ''}`}
                    onClick={() => setComposerTab('write')}
                  >
                    <Edit3 size={13} /> Compose
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={composerTab === 'preview'}
                    className={`composer-tab ${composerTab === 'preview' ? 'active' : ''}`}
                    onClick={() => setComposerTab('preview')}
                  >
                    <Eye size={13} /> Preview
                  </button>
                </div>
              )}
            </div>

            {submittedDraft ? (
              <div className="draft-confirmation">
                <div className="draft-badge">
                  <Check size={15} /> Ready to Send
                </div>
                <h3>Choose how to deliver your note</h3>
                <p className="draft-desc">
                  Your mail app was opened. You can also send immediately via Gmail Web, WhatsApp,
                  or copy the message below:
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
                    Open in Gmail Web <ExternalLink size={15} />
                  </a>
                  <a
                    href={buildWhatsAppHref(submittedDraft)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    Send via WhatsApp <ExternalLink size={15} />
                  </a>
                  <a href={buildMailtoHref(submittedDraft)} className="btn btn-outline">
                    Mail App <Mail size={15} />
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
                    {copiedId === 'full-msg' ? <Check size={15} /> : <Copy size={15} />}
                    {copiedId === 'full-msg' ? 'Copied' : 'Copy Message'}
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-ghost reset-compose-btn"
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
            ) : composerTab === 'preview' ? (
              <div className="envelope-preview-stage">
                <div className="envelope-header-card">
                  <div>
                    <span>To</span>
                    <strong>{profileData.email}</strong>
                  </div>
                  <div>
                    <span>From</span>
                    <strong>
                      {formData.name || 'Your Name'} ({formData.email || 'name@company.com'})
                    </strong>
                  </div>
                  <div>
                    <span>Subject</span>
                    <strong>{formData.subject}</strong>
                  </div>
                </div>
                <div className="envelope-body-card">
                  <p>
                    {formData.message ||
                      'No message written yet — click "Use Starter Note" or switch back to Compose.'}
                  </p>
                </div>
                <div className="envelope-actions-row">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={handleInsertStarterNote}
                  >
                    <Sparkles size={14} /> Use Starter Note
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setComposerTab('write')}
                  >
                    <Edit3 size={14} /> Back to Compose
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
                    <label htmlFor="email">
                      Your Email
                      {formData.email && !isEmailValid && (
                        <span className="field-warn"> · Invalid email</span>
                      )}
                    </label>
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
                  <label>Role Focus</label>
                  <div className="chip-selector-row" role="radiogroup" aria-label="Role focus">
                    {SUBJECT_OPTIONS.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={formData.subject === option.id}
                        className={`choice-pill ${formData.subject === option.id ? 'active' : ''}`}
                        onClick={() => setFormData((prev) => ({ ...prev, subject: option.id }))}
                      >
                        {option.short}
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
                      onClick={handleInsertStarterNote}
                    >
                      <Sparkles size={13} /> Use Starter Note
                    </button>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Share your internship role details or click 'Use Starter Note'..."
                  />
                </div>

                <div className="composer-submit-row">
                  <span className="readiness-hint">
                    {isReadyToDispatch
                      ? 'Ready to send via Email or WhatsApp'
                      : 'Fill name, valid email & message'}
                  </span>
                  <button type="submit" className="btn btn-primary submit-btn">
                    Send Message <Send size={16} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
