import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  ArrowRight,
  Compass,
  RotateCcw,
  Layers,
  Database,
  LineChart,
  Code2,
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import './Skills.css';

const DOMAIN_NODES = [
  {
    id: 'Data Science',
    label: 'Data Science & ML',
    shortLabel: 'Data Science',
    x: 270,
    y: 66,
    color: '#38bdf8',
  },
  {
    id: 'Database',
    label: 'Database & SQL',
    shortLabel: 'Database',
    x: 424,
    y: 138,
    color: '#10b981',
  },
  {
    id: 'Development',
    label: 'Software Dev',
    shortLabel: 'Software Dev',
    x: 424,
    y: 282,
    color: '#818cf8',
  },
  {
    id: 'Tools',
    label: 'Tools & Platform',
    shortLabel: 'Tools & Ops',
    x: 270,
    y: 354,
    color: '#f59e0b',
  },
  {
    id: 'Networking',
    label: 'Networking',
    shortLabel: 'Networking',
    x: 116,
    y: 282,
    color: '#06b6d4',
  },
  {
    id: 'Soft Skills',
    label: 'Soft Skills & EN/BM',
    shortLabel: 'Soft Skills',
    x: 116,
    y: 138,
    color: '#a78bfa',
  },
];

const CROSS_EDGES = [
  { from: 'Data Science', to: 'Database', label: 'SQL & ETL' },
  { from: 'Database', to: 'Development', label: 'RLS Schema' },
  { from: 'Data Science', to: 'Development', label: 'Analytics UI' },
  { from: 'Networking', to: 'Tools', label: 'Packet Tracer' },
  { from: 'Soft Skills', to: 'Data Science', label: 'Data Storytelling' },
  { from: 'Tools', to: 'Development', label: 'Git CI/CD' },
];

const ROLE_TRACKS = [
  {
    id: 'all',
    label: 'Full Architecture',
    icon: Layers,
    domains: ['Data Science', 'Database', 'Development', 'Tools', 'Networking', 'Soft Skills'],
    narrative:
      'Complete engineering profile spanning analytics pipelines, PostgreSQL schema design, and React/TypeScript portals.',
    ctaLabel: 'Explore SAKT Case Study',
    ctaHref: '#projects',
  },
  {
    id: 'analyst',
    label: 'Data Analyst Track',
    icon: LineChart,
    domains: ['Data Science', 'Database', 'Soft Skills'],
    narrative:
      'Focused on SQL querying, Python workflows, data cleaning, SAS Viya, Power BI reporting, and stakeholder insights.',
    ctaLabel: 'Test SQL & Cleaning Live',
    ctaHref: '#datalab',
  },
  {
    id: 'swe',
    label: 'Software Eng Track',
    icon: Code2,
    domains: ['Development', 'Database', 'Tools'],
    narrative:
      'Focused on React, TypeScript, modular architecture, Row-Level Security (RLS), Git workflows, and SRS/UML documentation.',
    ctaLabel: 'Inspect SAKT Architecture',
    ctaHref: '#projects',
  },
  {
    id: 'systems',
    label: 'Database & Infra',
    icon: Database,
    domains: ['Database', 'Networking', 'Tools'],
    narrative:
      'Focused on 3NF PostgreSQL/MySQL schema integrity, RLS policies, CCNA network configuration, and cloud fundamentals.',
    ctaLabel: 'Inspect CCNA & Cloud Certs',
    ctaHref: '#education',
  },
];

const DOMAIN_COLOR_MAP = Object.fromEntries(DOMAIN_NODES.map((d) => [d.id, d.color]));

const NODE_MAP = Object.fromEntries(DOMAIN_NODES.map((d) => [d.id, d]));

const Skills = ({ isBand = false, stepNumber = '02', onSignal }) => {
  const [activeTrackId, setActiveTrackId] = useState('all');
  const [isolatedDomain, setIsolatedDomain] = useState(null);
  const [hoveredDomain, setHoveredDomain] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const activeTrack = ROLE_TRACKS.find((t) => t.id === activeTrackId) || ROLE_TRACKS[0];
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingSkills = useMemo(() => {
    return skillsData.filter((skill) => {
      if (normalizedQuery) {
        return (
          skill.name.toLowerCase().includes(normalizedQuery) ||
          skill.context.toLowerCase().includes(normalizedQuery) ||
          skill.category.toLowerCase().includes(normalizedQuery)
        );
      }
      if (isolatedDomain) {
        return skill.category === isolatedDomain;
      }
      return activeTrack.domains.includes(skill.category);
    });
  }, [normalizedQuery, isolatedDomain, activeTrack]);

  const highlightedDomainSet = useMemo(() => {
    if (normalizedQuery) {
      return new Set(matchingSkills.map((s) => s.category));
    }
    if (isolatedDomain) {
      return new Set([isolatedDomain]);
    }
    return new Set(activeTrack.domains);
  }, [normalizedQuery, matchingSkills, isolatedDomain, activeTrack]);

  const handleTrackSelect = (trackId) => {
    setActiveTrackId(trackId);
    setIsolatedDomain(null);
    if (trackId === 'analyst') onSignal?.('data');
    else if (trackId === 'swe') onSignal?.('swe');
  };

  const handleNodeToggle = (domainId) => {
    setSearchQuery('');
    setIsolatedDomain((prev) => (prev === domainId ? null : domainId));
    if (domainId === 'Data Science' || domainId === 'Database') onSignal?.('data');
    else if (domainId === 'Development') onSignal?.('swe');
  };

  const focusDomain = hoveredDomain || isolatedDomain;

  return (
    <section id="skills" className={`section ${isBand ? 'section-band' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{stepNumber} / Architecture &amp; Capabilities</span>
          <h2 className="section-title">Interactive Skill Architecture</h2>
          <p className="section-subtitle">
            Switch target role tracks, explore domain dependencies in the topology map, or search
            any technology to inspect concrete project proof.
          </p>
        </div>

        {/* Smart Controls Bar */}
        <div className="skills-controls-bar">
          <div className="track-tabs" role="tablist" aria-label="Target Engineering Tracks">
            {ROLE_TRACKS.map((track) => {
              const Icon = track.icon;
              const isActive = activeTrackId === track.id && !isolatedDomain && !normalizedQuery;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`track-tab-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleTrackSelect(track.id)}
                >
                  <Icon size={15} />
                  <span>{track.label}</span>
                </button>
              );
            })}
          </div>

          <div className="skills-search-box">
            <Search size={15} className="skills-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Spotlight skill (SQL, Python, RLS, SAS)..."
              aria-label="Search skills"
            />
            {searchQuery && (
              <button
                type="button"
                className="skills-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear skill search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Two-Column Topology Graph + Live Engineering Dossier */}
        <div className="skills-architecture-grid">
          {/* Left: Interactive SVG Knowledge Constellation */}
          <div className="surface-card arch-graph-card">
            <div className="arch-card-head">
              <span className="arch-head-tag">
                <Compass size={14} /> Domain Topology Map
              </span>
              {isolatedDomain && (
                <button
                  type="button"
                  className="arch-reset-btn"
                  onClick={() => setIsolatedDomain(null)}
                >
                  <RotateCcw size={13} /> Show Full Track
                </button>
              )}
            </div>

            <div className="arch-svg-wrap">
              <svg
                viewBox="0 0 540 420"
                className="arch-svg"
                role="img"
                aria-label="Interactive domain relationship map showing Ikraq engineering and data science capabilities"
              >
                {/* Orbital Radar Rings */}
                <ellipse
                  cx="270"
                  cy="210"
                  rx="154"
                  ry="144"
                  className="orbit-ring"
                  strokeDasharray="4 6"
                />
                <circle cx="270" cy="210" r="82" className="orbit-ring-inner" />

                {/* Cross-Domain Synergy Edges */}
                {CROSS_EDGES.map((edge) => {
                  const a = NODE_MAP[edge.from];
                  const b = NODE_MAP[edge.to];
                  const isActive =
                    highlightedDomainSet.has(edge.from) && highlightedDomainSet.has(edge.to);
                  const isFocused =
                    focusDomain && (edge.from === focusDomain || edge.to === focusDomain);
                  return (
                    <line
                      key={`${edge.from}-${edge.to}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      className={`cross-edge ${isActive ? 'active' : 'dimmed'} ${
                        isFocused ? 'focused' : ''
                      }`}
                    />
                  );
                })}

                {/* Spokes from Core to each Domain Node */}
                {DOMAIN_NODES.map((node) => {
                  const isActive = highlightedDomainSet.has(node.id);
                  return (
                    <line
                      key={`spoke-${node.id}`}
                      x1="270"
                      y1="210"
                      x2={node.x}
                      y2={node.y}
                      stroke={isActive ? node.color : 'currentColor'}
                      className={`core-spoke ${isActive ? 'active' : 'dimmed'}`}
                    />
                  );
                })}

                {/* Central Core Hub */}
                <g className="core-hub">
                  <circle cx="270" cy="210" r="46" className="core-circle-outer" />
                  <circle cx="270" cy="210" r="39" className="core-circle-inner" />
                  <text x="270" y="204" textAnchor="middle" className="core-title">
                    iK Stack
                  </text>
                  <text x="270" y="223" textAnchor="middle" className="core-count">
                    {matchingSkills.length} active
                  </text>
                </g>

                {/* Interactive Domain Hubs */}
                {DOMAIN_NODES.map((node) => {
                  const domainCount = skillsData.filter((s) => s.category === node.id).length;
                  const isActive = highlightedDomainSet.has(node.id);
                  const isPinned = isolatedDomain === node.id;

                  return (
                    <g
                      key={node.id}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isPinned}
                      aria-label={`Isolate ${node.label} (${domainCount} skills)`}
                      className={`domain-node ${isActive ? 'active' : 'dimmed'} ${
                        isPinned ? 'pinned' : ''
                      }`}
                      onClick={() => handleNodeToggle(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleNodeToggle(node.id);
                        }
                      }}
                      onMouseEnter={() => setHoveredDomain(node.id)}
                      onMouseLeave={() => setHoveredDomain(null)}
                    >
                      {isPinned && (
                        <rect
                          x={node.x - 69}
                          y={node.y - 26}
                          width="138"
                          height="52"
                          rx="15"
                          fill="none"
                          stroke={node.color}
                          strokeWidth="2"
                          strokeOpacity="0.65"
                        />
                      )}
                      <rect
                        x={node.x - 64}
                        y={node.y - 21}
                        width="128"
                        height="42"
                        rx="12"
                        className="node-box"
                        stroke={isActive ? node.color : undefined}
                      />
                      <circle cx={node.x - 46} cy={node.y} r="4.5" fill={node.color} />
                      <text x={node.x + 6} y={node.y - 2} textAnchor="middle" className="node-label">
                        {node.shortLabel}
                      </text>
                      <text x={node.x + 6} y={node.y + 13} textAnchor="middle" className="node-sub">
                        {domainCount} skills
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <p className="arch-footnote">
              Click any node in the map to isolate a single domain, or switch role tracks above.
            </p>
          </div>

          {/* Right: Live Engineering Dossier & Applied Proof Matrix */}
          <div className="surface-card dossier-panel">
            <div className="dossier-header">
              <div>
                <span className="dossier-eyebrow">
                  {normalizedQuery
                    ? `Filtered View • "${searchQuery}"`
                    : isolatedDomain
                      ? `Isolated Domain • ${isolatedDomain}`
                      : activeTrack.label}
                </span>
                <p className="dossier-narrative">
                  {isolatedDomain
                    ? `Showing all verified ${isolatedDomain} capabilities and where they are applied.`
                    : activeTrack.narrative}
                </p>
              </div>
              <span className="mono-tag dossier-count">{matchingSkills.length} specs</span>
            </div>

            {matchingSkills.length === 0 ? (
              <div className="skills-empty-dossier">
                <p>No listed stack item matches &ldquo;{searchQuery}&rdquo;.</p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    setSearchQuery('');
                    setIsolatedDomain(null);
                    setActiveTrackId('all');
                  }}
                >
                  Reset View
                </button>
              </div>
            ) : (
              <ul className="dossier-spec-list">
                {matchingSkills.map((skill) => {
                  const dotColor = DOMAIN_COLOR_MAP[skill.category] || '#38bdf8';
                  return (
                    <li className="dossier-spec-row" key={skill.name}>
                      <div className="spec-row-left">
                        <span
                          className="spec-domain-dot"
                          style={{ backgroundColor: dotColor }}
                          aria-hidden="true"
                        />
                        <strong className="spec-skill-name">{skill.name}</strong>
                        <span className="spec-cat-label">{skill.category}</span>
                      </div>
                      <p className="spec-proof">{skill.context}</p>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="dossier-footer">
              <a href={activeTrack.ctaHref} className="btn btn-primary btn-sm">
                {activeTrack.ctaLabel} <ArrowRight size={15} />
              </a>
              <span className="dossier-footer-note">Verified across UTHM, UiTM &amp; SAKT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
