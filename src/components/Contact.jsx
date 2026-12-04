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
  CalendarRange,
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

const ARRANGEMENT_CHIPS = ['On-Site', 'Hybrid', 'Remote'];
const INTERVIEW_CHIPS = ['Google Meet / Teams', 'Phone Screen', 'Technical Task'];

const INTERNSHIP_PHASES = [
  {
    id: 'phase-1',
    span: 'Aug – Sep 2026',
    title: 'Phase 1 · Domain & Data Onboarding',
    detail:
      'Ramp up fast on your team’s codebase, relational schemas, SQL pipelines, and reporting standards.',
  },
  {
    id: 'phase-2',
    span: 'Oct – Nov 2026',
    title: 'Phase 2 · Production Delivery & Analytics',
    detail:
      'Ship full-stack features, clean data workflows, automated KPI dashboards, and tested database modules.',
  },
  {
    id: 'phase-3',
    span: 'Dec 2026 – Jan 2027',
    title: 'Phase 3 · Optimization & Handover',
    detail:
      'Document architecture (SRS/UML/ERD), harden edge cases, and complete final UTHM industrial evaluation.',
  },
];

function getMalaysiaTimeString() {
  try {
    return new Intl.DateTimeFormat('en-MY', {
      timeZone: 'Asia/Kuala_Lumpur',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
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
  const [arrangement, setArrangement] = useState('Hybrid');
  const [interviewStep, setInterviewStep] = useState('Google Meet / Teams');
  const [activePhaseId, setActivePhaseId] = useState(INTERNSHIP_PHASES[0].id);
  const [composerTab, setComposerTab] = useState('write');
  const [submittedDraft, setSubmittedDraft] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [malaysiaTime, setMalaysiaTime] = useState(getMalaysiaTimeString);
  const nameInputRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setMalaysiaTime(getMalaysiaTimeString()), 1000);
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

  const synthesizeSmartTemplate = (subj, arr, iview) => {
    const senderGreet = formData.name ? `Best regards,\n${formData.name}` : 'Best regards,';
    if (subj === 'General Inquiry') {
      return `Hi Mohamad Ikraq,\n\nI saw your portfolio and wanted to connect regarding a software / data collaboration via ${iview}.\n\n${senderGreet}`;
    }
    return `Hi Mohamad Ikraq,\n\nWe reviewed your portfolio and would like to discuss a 6-month ${subj} (${arr}, ${profileData.internshipPeriod}) with our team.\n\nAre you available for a quick ${iview} session this week?\n\n${senderGreet}`;
  };

  const handleGenerateTemplate = () => {
    const generated = synthesizeSmartTemplate(formData.subject, arrangement, interviewStep);
    setFormData((prev) => ({ ...prev, message: generated }));
    setComposerTab('write');
  };

  const buildMailtoHref = (draft) => {
    const body = `From: ${draft.name} (${draft.email})\nArrangement: ${arrangement} | Preferred Next Step: ${interviewStep}\n\n${draft.message}`;
    return `mailto:${profileData.email}?subject=${encodeURIComponent(
      draft.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const buildGmailHref = (draft) => {
    const body = `From: ${draft.name} (${draft.email})\nArrangement: ${arrangement} | Preferred Next Step: ${interviewStep}\n\n${draft.message}`;
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profileData.email
    )}&su=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(body)}`;
  };

  const buildWhatsAppHref = (draft) => {
    const text = draft
      ? `[${draft.subject}] Hi Ikraq, I'm ${draft.name} (${draft.email}). ${draft.message}`
      : `Hi Mohamad Ikraq, I reviewed your portfolio and would like to connect regarding a ${formData.subject}.`;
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
      `Dispatch ready for ${profileData.email} — Gmail, WhatsApp & copy actions ready`
    );
  };

  const activePhase =
    INTERNSHIP_PHASES.find((p) => p.id === activePhaseId) || INTERNSHIP_PHASES[0];

  return (
    <section id="contact" className={`section ${isBand ? 'section-band' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{stepNumber} / Direct Dispatch Hub</span>
          <h2 className="section-title">Let&apos;s Connect</h2>
          <p className="section-subtitle">
            Seeking a 6-month industrial training placement ({profileData.internshipPeriod}) in
            Data Analytics, Data Science, or Software Engineering. Build a tailored inquiry or reach
            out in one click.
          </p>
        </div>

        <div className="contact-hub-grid">
          {/* Left Column: Live Availability Radar + Phase Timeline + 2x2 Action Tiles */}
          <div className="contact-left-col">
            <div className="surface-card availability-radar-card">
              <div className="radar-top-row">
                <span className="radar-live-badge">
                  <span className="badge-dot" /> Open for Aug 2026 Placement
                </span>
                <span className="radar-clock">
                  <Clock size={13} /> {malaysiaTime} MYT
                </span>
              </div>

              <div className="radar-headline">
                <CalendarRange size={18} className="radar-cal-icon" />
                <div>
                  <h3>6-Month Placement Roadmap</h3>
                  <p>Click any window below to preview internship readiness milestones:</p>
                </div>
              </div>

              <div className="phase-pills" role="tablist" aria-label="Internship timeline phases">
                {INTERNSHIP_PHASES.map((phase) => (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={activePhase.id === phase.id}
                    className={`phase-pill-btn ${activePhase.id === phase.id ? 'active' : ''}`}
                    onClick={() => setActivePhaseId(phase.id)}
                  >
                    {phase.span}
                  </button>
                ))}
              </div>

              <div className="phase-detail-box" role="tabpanel">
                <strong>{activePhase.title}</strong>
                <p>{activePhase.detail}</p>
              </div>
            </div>

            <div className="contact-tiles-grid">
              <div className="surface-card contact-bento-tile">
                <div className="tile-head">
                  <div className="tile-icon">
                    <Mail size={18} />
                  </div>
                  <button
                    type="button"
                    className="tile-action-pill"
                    onClick={() =>
                      handleCopyItem('email', profileData.email, `Email copied: ${profileData.email}`)
                    }
                  >
                    {copiedId === 'email' ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedId === 'email' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <span className="tile-label">Direct Email</span>
                <a href={`mailto:${profileData.email}`} className="tile-value">
                  {profileData.email}
                </a>
              </div>

              <div className="surface-card contact-bento-tile">
                <div className="tile-head">
                  <div className="tile-icon tile-icon-emerald">
                    <MessageSquare size={18} />
                  </div>
                  <div className="tile-multi-actions">
                    <button
                      type="button"
                      className="tile-action-pill"
                      onClick={() =>
                        handleCopyItem(
                          'phone',
                          profileData.phoneDisplay,
                          `Phone copied: ${profileData.phoneDisplay}`
                        )
                      }
                      aria-label="Copy phone number"
                    >
                      {copiedId === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                    <a
                      href={buildWhatsAppHref(null)}
                      target="_blank"
                      rel="noreferrer"
                      className="tile-action-pill tile-wa-link"
                    >
                      <span>WhatsApp</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
                <span className="tile-label">Phone / WhatsApp</span>
                <a href={profileData.phoneHref} className="tile-value">
                  {profileData.phoneDisplay}
                </a>
              </div>

              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="surface-card interactive-card contact-bento-tile"
              >
                <div className="tile-head">
                  <div className="tile-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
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
                  <span className="tile-action-pill">
                    <span>Explore</span>
                    <ExternalLink size={12} />
                  </span>
                </div>
                <span className="tile-label">GitHub Repositories</span>
                <span className="tile-value">{profileData.githubHandle}</span>
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Kluang,+Johor,+Malaysia"
                target="_blank"
                rel="noreferrer"
                className="surface-card interactive-card contact-bento-tile"
              >
                <div className="tile-head">
                  <div className="tile-icon">
                    <MapPin size={18} />
                  </div>
                  <span className="tile-action-pill">
                    <span>Map</span>
                    <ExternalLink size={12} />
                  </span>
                </div>
                <span className="tile-label">Home &amp; Campus Base</span>
                <span className="tile-value">Kluang / Batu Pahat, Johor</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Smart Composer & Envelope Preview */}
          <div className="surface-card contact-composer-card">
            <div className="composer-topbar">
              <div className="composer-route">
                <span className={`route-dot ${isReadyToDispatch || submittedDraft ? 'ready' : ''}`} />
                <span>To: {profileData.email}</span>
              </div>

              {!submittedDraft && (
                <div className="composer-mode-tabs" role="tablist" aria-label="Composer view mode">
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
                    <Eye size={13} /> Envelope Preview
                  </button>
                </div>
              )}
            </div>

            {submittedDraft ? (
              <div className="draft-confirmation">
                <div className="draft-badge">
                  <Check size={16} /> Message Payload Ready
                </div>
                <h3>Send to {profileData.email}</h3>
                <p className="draft-desc">
                  Your mail client was triggered. Pick any instant dispatch channel below — Gmail
                  Web, WhatsApp, or Copy — to guarantee delivery on any device:
                </p>

                <div className="draft-preview-box">
                  <div className="draft-meta">
                    <span>
                      <strong>Subject:</strong> {submittedDraft.subject} ({arrangement})
                    </span>
                    <span>
                      <strong>From:</strong> {submittedDraft.name} ({submittedDraft.email})
                    </span>
                    <span>
                      <strong>Next Step:</strong> {interviewStep}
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
                    Default Mail App <Mail size={15} />
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() =>
                      handleCopyItem(
                        'full-msg',
                        `To: ${profileData.email}\nSubject: ${submittedDraft.subject}\nFrom: ${submittedDraft.name} (${submittedDraft.email})\nArrangement: ${arrangement} | Next Step: ${interviewStep}\n\n${submittedDraft.message}`,
                        'Full email message copied to clipboard'
                      )
                    }
                  >
                    {copiedId === 'full-msg' ? <Check size={15} /> : <Copy size={15} />}
                    {copiedId === 'full-msg' ? 'Message Copied' : 'Copy Full Message'}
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
                  <RotateCcw size={15} /> Compose Another Inquiry
                </button>
              </div>
            ) : composerTab === 'preview' ? (
              <div className="envelope-preview-stage">
                <div className="envelope-header-card">
                  <div>
                    <span>Recipient</span>
                    <strong>{profileData.email}</strong>
                  </div>
                  <div>
                    <span>From</span>
                    <strong>
                      {formData.name || 'Recruiter / Hiring Manager'} (
                      {formData.email || 'name@company.com'})
                    </strong>
                  </div>
                  <div>
                    <span>Subject</span>
                    <strong>
                      {formData.subject} · {arrangement} · {interviewStep}
                    </strong>
                  </div>
                </div>
                <div className="envelope-body-card">
                  <p>
                    {formData.message ||
                      'Your message body is empty. Switch to Compose or click "Build Tailored Draft" below to generate a starter inquiry.'}
                  </p>
                </div>
                <div className="envelope-actions-row">
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={handleGenerateTemplate}
                  >
                    <Sparkles size={14} /> Build Tailored Draft
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setComposerTab('write')}
                  >
                    <Edit3 size={14} /> Back to Edit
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
                        <span className="field-warn"> · Enter valid email</span>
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

                <div className="smart-context-row">
                  <div className="form-group">
                    <label>Work Mode</label>
                    <div className="chip-selector-row">
                      {ARRANGEMENT_CHIPS.map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          className={`choice-pill choice-pill-sm ${arrangement === mode ? 'active' : ''}`}
                          onClick={() => setArrangement(mode)}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Next Step</label>
                    <div className="chip-selector-row">
                      {INTERVIEW_CHIPS.map((iv) => (
                        <button
                          key={iv}
                          type="button"
                          className={`choice-pill choice-pill-sm ${interviewStep === iv ? 'active' : ''}`}
                          onClick={() => setInterviewStep(iv)}
                        >
                          {iv}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <div className="label-row">
                    <label htmlFor="message">Message</label>
                    <button
                      type="button"
                      className="template-fill-btn"
                      onClick={handleGenerateTemplate}
                    >
                      <Sparkles size={13} /> Build Tailored Draft
                    </button>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Write your note or click 'Build Tailored Draft' to synthesize one from your selections above..."
                  />
                </div>

                <div className="composer-submit-row">
                  <span className="readiness-hint">
                    {isReadyToDispatch
                      ? 'Ready to dispatch via Email / Gmail / WhatsApp'
                      : `${formData.message.trim().length} chars`}
                  </span>
                  <button type="submit" className="btn btn-primary submit-btn">
                    Dispatch to Ikraq <Send size={16} />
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
