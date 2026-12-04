import React, { useState, useRef } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Play,
  Terminal,
  Database,
  Layers,
} from 'lucide-react';
import DataConstellation from './DataConstellation';
import { profileData, skillsData, certificationsData } from '../data/portfolioData';
import './Hero.css';

const CODE_TABS = [
  {
    id: 'python',
    filename: 'profile.py',
    icon: Terminal,
    raw: `import pandas as pd\n\ncandidate = {\n    "name": "Mohamad Ikraq Izhar",\n    "university": "UTHM (CGPA 3.29)",\n    "focus": ["Data Analytics", "Data Science", "Full Stack"],\n    "stack": ["Python", "SQL", "PostgreSQL", "React", "SAS", "Power BI"],\n    "internship": "3 Aug 2026 - 15 Jan 2027",\n}\n\ndef readiness_summary(profile):\n    return f"{profile['name']} ready for {profile['internship']}"`,
  },
  {
    id: 'sql',
    filename: 'sakt.sql',
    icon: Database,
    raw: `-- Automated SAKT cohort performance & risk segmentation\nSELECT\n    s.student_id,\n    ROUND(AVG(e.score), 2) AS avg_score,\n    ROUND(AVG(a.present::int) * 100, 1) AS attendance_pct,\n    RANK() OVER (PARTITION BY s.class_id ORDER BY AVG(e.score) DESC) AS class_rank\nFROM students s\nJOIN exam_scores e ON e.student_id = s.student_id\nJOIN attendance_logs a ON a.student_id = s.student_id\nGROUP BY s.student_id, s.class_id;`,
  },
];

const STACK_BUCKETS = [
  {
    label: 'Data Science & SQL',
    items: 'Python, SQL, SAS, Power BI, Data Modelling',
    count: `${skillsData.filter((s) => s.category === 'Data Science').length} skills`,
  },
  {
    label: 'Full-Stack & Security',
    items: 'React, TypeScript, JavaScript, PostgreSQL RLS',
    count: `${skillsData.filter((s) => s.category === 'Development' || s.category === 'Database').length} skills`,
  },
  {
    label: 'Verified Credentials',
    items: 'SAS Viya, Data Literacy, CCNA Networks, Cloud',
    count: `${certificationsData.length} certs`,
  },
];

const Hero = ({
  onHireClick,
  onOpenResume,
  onCopy,
  runSignal,
  adaptiveCopy,
  layoutMode = 'exploratory',
  onSignal,
}) => {
  const [activeTab, setActiveTab] = useState('python');
  const [copiedCode, setCopiedCode] = useState(false);
  const [hasExecuted, setHasExecuted] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const sectionRef = useRef(null);

  const handlePointerMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { ...pointerRef.current, active: false };
  };

  React.useEffect(() => {
    if (runSignal > 0) {
      setActiveTab('output');
      setHasExecuted(true);
    }
  }, [runSignal]);

  const currentScript = CODE_TABS.find((t) => t.id === activeTab) || CODE_TABS[0];

  const handleCopyCode = async () => {
    const textToCopy =
      activeTab === 'output'
        ? `Candidate: ${profileData.fullName}\nUTHM CGPA: 3.29 | UiTM CGPA: 3.07\nFocus: Data Analytics, Data Science & Software Engineering\nAvailability: ${profileData.internshipPeriod}`
        : currentScript.raw;

    await onCopy(textToCopy, 'Code snippet copied to clipboard');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleRunAnalysis = () => {
    setActiveTab('output');
    setHasExecuted(true);
    onSignal?.('data');
  };

  const primaryHref =
    layoutMode === 'data-focus'
      ? '#datalab'
      : layoutMode === 'essentials'
        ? '#contact'
        : layoutMode === 'editorial'
          ? '#education'
          : '#projects';

  const copy = adaptiveCopy || {
    eyebrow: `Seeking 6-Month Internship (${profileData.internshipPeriod})`,
    headlineLead: 'Building data-driven software with',
    headlineAccent: 'analytical precision.',
    subtitleLead: profileData.summary,
    primaryCta: 'Explore SAKT Project',
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`hero-section section ${layoutMode === 'essentials' ? 'hero-essentials' : ''}`}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      <DataConstellation pointerRef={pointerRef} />
      <div className="hero-ambient" aria-hidden="true">
        <div className="ambient-orb orb-1" />
        <div className="ambient-orb orb-2" />
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <button
            type="button"
            className="hero-badge"
            onClick={onHireClick}
            title="Jump to contact form for internship opportunities"
          >
            <span className="badge-dot" />
            <span>{copy.eyebrow}</span>
            <ArrowRight size={14} className="badge-arrow" />
          </button>

          <h1 className="hero-title">
            {copy.headlineLead}{' '}
            <span className="gradient-text">{copy.headlineAccent}</span>
          </h1>

          <p className="hero-identity">
            Hi, I&apos;m <strong>{profileData.shortName}</strong> — Final-year Software
            Engineering student at <strong>{profileData.university}</strong>.
          </p>

          <p className="hero-description">{copy.subtitleLead}</p>

          <div className="hero-actions">
            <a href={primaryHref} className="btn btn-primary hero-btn">
              {copy.primaryCta} <ArrowRight size={17} />
            </a>
            <button type="button" onClick={onHireClick} className="btn btn-outline hero-btn">
              Hire Me for Internship
            </button>
            <button
              type="button"
              onClick={() => {
                onSignal?.('recruiter');
                onOpenResume();
              }}
              className="btn btn-outline hero-btn"
            >
              <FileText size={16} /> Resume
            </button>
          </div>

          <div className="hero-meta-strip">
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="meta-chip"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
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
              <span>{profileData.githubHandle}</span>
            </a>

            <button
              type="button"
              onClick={() => onCopy(profileData.email, 'Email copied: ' + profileData.email)}
              className="meta-chip"
              title="Click to copy email address"
            >
              <Mail size={15} />
              <span>{profileData.email}</span>
              <Copy size={13} className="meta-chip-action" />
            </button>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Kluang,+Johor,+Malaysia"
              target="_blank"
              rel="noreferrer"
              className="meta-chip"
            >
              <MapPin size={15} />
              <span>{profileData.location}</span>
            </a>
          </div>
        </div>

        <div className="hero-console surface-card">
          <div className="console-topbar">
            <div className="console-tabs" role="tablist" aria-label="Interactive Code Preview Tabs">
              {CODE_TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`console-tab ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <Icon size={13} />
                    <span>{tab.filename}</span>
                  </button>
                );
              })}
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'output'}
                className={`console-tab ${activeTab === 'output' ? 'active' : ''}`}
                onClick={() => setActiveTab('output')}
              >
                <Layers size={13} />
                <span>summary</span>
              </button>
            </div>

            <div className="console-controls">
              <button
                type="button"
                className="console-action-btn"
                onClick={handleCopyCode}
                title="Copy current view"
              >
                {copiedCode ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedCode ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                type="button"
                className="console-run-btn"
                onClick={handleRunAnalysis}
                title="Run interactive readiness summary"
              >
                <Play size={12} fill="currentColor" />
                <span>Run</span>
              </button>
            </div>
          </div>

          <div className="console-body">
            {activeTab === 'python' && (
              <pre className="code-snippet">
                <code>
                  <span className="tok-kw">import</span> pandas <span className="tok-kw">as</span> pd{'\n\n'}
                  candidate = {'{\n'}
                  {'  '}<span className="tok-str">&quot;name&quot;</span>: <span className="tok-str">&quot;Mohamad Ikraq Izhar&quot;</span>,{'\n'}
                  {'  '}<span className="tok-str">&quot;university&quot;</span>: <span className="tok-str">&quot;UTHM (CGPA 3.29)&quot;</span>,{'\n'}
                  {'  '}<span className="tok-str">&quot;focus&quot;</span>: [<span className="tok-str">&quot;Data Analytics&quot;</span>, <span className="tok-str">&quot;Data Science&quot;</span>],{'\n'}
                  {'  '}<span className="tok-str">&quot;stack&quot;</span>: [<span className="tok-str">&quot;Python&quot;</span>, <span className="tok-str">&quot;SQL&quot;</span>, <span className="tok-str">&quot;PostgreSQL&quot;</span>, <span className="tok-str">&quot;React&quot;</span>],{'\n'}
                  {'  '}<span className="tok-str">&quot;internship&quot;</span>: <span className="tok-str">&quot;3 Aug 2026 - 15 Jan 2027&quot;</span>,{'\n'}
                  {'}'}{'\n\n'}
                  <span className="tok-kw">def</span> <span className="tok-fn">readiness_summary</span>(profile):{'\n'}
                  {'    '}<span className="tok-kw">return</span> <span className="tok-str">f&quot;{'{profile[\'name\']}'} ready for {'{profile[\'internship\']}'}&quot;</span>
                </code>
              </pre>
            )}

            {activeTab === 'sql' && (
              <pre className="code-snippet">
                <code>
                  <span className="tok-com">-- SAKT cohort performance &amp; rank query</span>{'\n'}
                  <span className="tok-kw">SELECT</span>{'\n'}
                  {'  '}s.student_id,{'\n'}
                  {'  '}<span className="tok-fn">ROUND</span>(<span className="tok-fn">AVG</span>(e.score), <span className="tok-num">2</span>) <span className="tok-kw">AS</span> avg_score,{'\n'}
                  {'  '}<span className="tok-fn">ROUND</span>(<span className="tok-fn">AVG</span>(a.present::int) * <span className="tok-num">100</span>, <span className="tok-num">1</span>) <span className="tok-kw">AS</span> attend_pct,{'\n'}
                  {'  '}<span className="tok-fn">RANK</span>() <span className="tok-kw">OVER</span> (<span className="tok-kw">PARTITION BY</span> s.class_id <span className="tok-kw">ORDER BY</span> <span className="tok-fn">AVG</span>(e.score) <span className="tok-kw">DESC</span>){'\n'}
                  <span className="tok-kw">FROM</span> students s{'\n'}
                  <span className="tok-kw">JOIN</span> exam_scores e <span className="tok-kw">ON</span> e.student_id = s.student_id{'\n'}
                  <span className="tok-kw">JOIN</span> attendance_logs a <span className="tok-kw">ON</span> a.student_id = s.student_id{'\n'}
                  <span className="tok-kw">GROUP BY</span> s.student_id, s.class_id;
                </code>
              </pre>
            )}

            {activeTab === 'output' && (
              <div className="console-output">
                <div className="output-status-row">
                  <span className="output-pill">
                    <span className="badge-dot" />
                    {hasExecuted ? 'Script Executed' : 'Candidate Profile Snapshot'}
                  </span>
                  <span className="output-meta">UTHM • B.CS Software Engineering</span>
                </div>

                <div className="output-kpis">
                  <div className="output-kpi">
                    <span className="kpi-label">B.CS CGPA</span>
                    <strong className="kpi-value">3.29 / 4.0</strong>
                  </div>
                  <div className="output-kpi">
                    <span className="kpi-label">Certifications</span>
                    <strong className="kpi-value">5 Verified</strong>
                  </div>
                  <div className="output-kpi">
                    <span className="kpi-label">Languages</span>
                    <strong className="kpi-value">EN / BM</strong>
                  </div>
                </div>

                <div className="output-buckets">
                  {STACK_BUCKETS.map((bucket) => (
                    <div className="output-bucket-row" key={bucket.label}>
                      <div className="output-bucket-main">
                        <strong>{bucket.label}</strong>
                        <span>{bucket.items}</span>
                      </div>
                      <span className="output-bucket-count">{bucket.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="console-footer">
            <span>Status: Ready for 6-month Industrial Training</span>
            <span>Batu Pahat / Kluang, Johor</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
