import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Layers,
  BarChart3,
  ShieldCheck,
  FileCode2,
  CalendarCheck,
  ArrowUpRight,
} from 'lucide-react';
import { flagshipProject, profileData } from '../data/portfolioData';
import './Projects.css';

const MODULE_ICONS = {
  analytics: BarChart3,
  attendance: CalendarCheck,
  rls: ShieldCheck,
  sdlc: FileCode2,
};

const Projects = ({ isBand = true, stepNumber = '03', onSignal }) => {
  const [activeModuleId, setActiveModuleId] = useState(flagshipProject.previewModules[0].id);
  const activeModule =
    flagshipProject.previewModules.find((m) => m.id === activeModuleId) ||
    flagshipProject.previewModules[0];

  return (
    <section id="projects" className={`section ${isBand ? 'section-band' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{stepNumber} / Featured Engineering Work</span>
          <h2 className="section-title">Flagship Case Study</h2>
          <p className="section-subtitle">
            Full-stack architecture and automated analytics designed to replace manual academic
            spreadsheets with secure, role-scoped visibility.
          </p>
        </div>

        <article className="surface-card project-showcase">
          <div className="project-showcase-top">
            <div className="project-main-info">
              <div className="project-badges">
                <span className="project-flagship-badge">
                  <Layers size={14} /> {flagshipProject.badge}
                </span>
                <span className="mono-tag">{flagshipProject.methodology}</span>
              </div>

              <h3 className="project-title">{flagshipProject.title}</h3>
              <p className="project-role">{flagshipProject.role}</p>
              <p className="project-summary">{flagshipProject.summary}</p>

              <ul className="project-highlights">
                {flagshipProject.highlights.map((item, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="project-tags">
                {flagshipProject.tags.map((tag) => (
                  <span key={tag} className="mono-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-cta-row">
                <a
                  href={flagshipProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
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
                    aria-hidden="true"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17A5.3 5.3 0 0 0 19 4.5a5.3 5.3 0 0 0-.1-3.5s-1.4-.4-4.5 2.5a14.2 14.2 0 0 0-8 0C3.3 1 1.9 1.4 1.9 1.4A5.3 5.3 0 0 0 1.8 4.9a5.3 5.3 0 0 0-1.5 3.3c0 5.77 3.35 6.79 6.5 7.17A4.8 4.8 0 0 0 5.8 18v4" />
                  </svg>
                  View SAKT Repository
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  More on {profileData.githubHandle}
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>

            <div className="project-interactive-panel">
              <div className="panel-header">
                <span className="panel-eyebrow">Interactive System Explorer</span>
                <span className="panel-note">Illustrative Preview</span>
              </div>

              <div className="module-tabs" role="tablist" aria-label="SAKT System Modules">
                {flagshipProject.previewModules.map((mod) => {
                  const Icon = MODULE_ICONS[mod.id];
                  const isActive = mod.id === activeModule.id;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`module-tab-btn ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        setActiveModuleId(mod.id);
                        onSignal?.('swe');
                      }}
                    >
                      <Icon size={15} />
                      <span>{mod.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="module-stage" role="tabpanel">
                <h4>{activeModule.title}</h4>
                <p className="module-desc">{activeModule.description}</p>

                {activeModule.metrics && (
                  <div className="module-metric-cards">
                    {activeModule.metrics.map((metric) => (
                      <div className="module-metric" key={metric.label}>
                        <span>{metric.label}</span>
                        <strong>{metric.value}</strong>
                      </div>
                    ))}
                  </div>
                )}

                {activeModule.chartBars && (
                  <div className="module-chart-box">
                    <div className="chart-legend">
                      <span>
                        <i className="legend-dot primary" /> Sample Class Performance
                      </span>
                      <span>
                        <i className="legend-dot muted" /> Cohort Benchmark
                      </span>
                    </div>
                    <div className="chart-rows">
                      {activeModule.chartBars.map((bar) => (
                        <div className="chart-row" key={bar.label}>
                          <span className="chart-label">{bar.label}</span>
                          <div className="chart-bar-wrap">
                            <div
                              className="chart-bar-cohort"
                              style={{ width: `${bar.cohortAvg}%` }}
                              title={`Cohort Avg: ${bar.cohortAvg}%`}
                            />
                            <div
                              className="chart-bar-score"
                              style={{ width: `${bar.score}%` }}
                              title={`Sample Score: ${bar.score}%`}
                            />
                          </div>
                          <span className="chart-val">{bar.score}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeModule.roles && (
                  <div className="rls-matrix">
                    {activeModule.roles.map((r) => (
                      <div className="rls-row" key={r.role}>
                        <div className="rls-row-head">
                          <strong>{r.role}</strong>
                          <span className="mono-tag">{r.scope}</span>
                        </div>
                        <p>{r.permissions}</p>
                      </div>
                    ))}
                  </div>
                )}

                {activeModule.deliverables && (
                  <div className="sdlc-grid">
                    {activeModule.deliverables.map((d) => (
                      <div className="sdlc-card" key={d.code}>
                        <span className="sdlc-code">{d.code}</span>
                        <div>
                          <strong>{d.name}</strong>
                          <p>{d.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Projects;
