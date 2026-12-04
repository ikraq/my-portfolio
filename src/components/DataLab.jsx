import React, { useState, useMemo, useCallback } from 'react';
import {
  Play,
  Database,
  Sparkles,
  RotateCcw,
  Download,
  Copy,
  Table2,
  BarChart3,
  Braces,
  AlertTriangle,
  CheckCircle2,
  Wand2,
} from 'lucide-react';
import {
  buildSandboxTables,
  SQL_PRESETS,
  executeSqlQuery,
  datasetToCsv,
} from '../utils/miniSqlEngine';
import './DataLab.css';

const TABLE_SCHEMAS = [
  {
    name: 'students',
    columns: ['student_id', 'name', 'class_name', 'stream', 'attendance_pct'],
  },
  {
    name: 'assessments',
    columns: ['assessment_id', 'student_id', 'subject', 'assessment_type', 'score'],
  },
  {
    name: 'attendance',
    columns: ['attendance_id', 'student_id', 'month', 'days_present', 'days_total'],
  },
];

const DataLab = ({ isBand = false, stepNumber = '04', onCopy, presetSignal, onSignal }) => {
  const [isCleaned, setIsCleaned] = useState(false);
  const [activePresetId, setActivePresetId] = useState(SQL_PRESETS[0].id);
  const [sqlText, setSqlText] = useState(SQL_PRESETS[0].sql);
  const [committedSql, setCommittedSql] = useState(SQL_PRESETS[0].sql);
  const [activeSchemaTable, setActiveSchemaTable] = useState('students');
  const [resultView, setResultView] = useState('table');
  const [selectedMetric, setSelectedMetric] = useState('');

  // React to Command Palette deep-trigger cleanly
  React.useEffect(() => {
    if (presetSignal?.seq > 0) {
      const target = SQL_PRESETS.find((p) => p.id === presetSignal.id) || SQL_PRESETS[0];
      setActivePresetId(target.id);
      setSqlText(target.sql);
      setCommittedSql(target.sql);
    }
  }, [presetSignal]);

  const sandbox = useMemo(() => buildSandboxTables(isCleaned), [isCleaned]);

  const queryOutcome = useMemo(() => {
    try {
      const result = executeSqlQuery(committedSql, sandbox.tables);
      return { ok: true, result, error: null };
    } catch (err) {
      return { ok: false, result: null, error: err.message };
    }
  }, [committedSql, sandbox.tables]);

  const handleRunSql = useCallback(() => {
    setCommittedSql(sqlText);
    onSignal?.('data');
  }, [sqlText, onSignal]);

  const handleSelectPreset = (preset) => {
    setActivePresetId(preset.id);
    setSqlText(preset.sql);
    setCommittedSql(preset.sql);
    setSelectedMetric('');
    onSignal?.('data');
  };

  const handleQuickQueryTable = (tableName) => {
    setActiveSchemaTable(tableName);
    const quickSql = `SELECT * FROM ${tableName} LIMIT 8;`;
    setActivePresetId('');
    setSqlText(quickSql);
    setCommittedSql(quickSql);
    setResultView('table');
  };

  const handleToggleCleaning = () => {
    setIsCleaned((prev) => !prev);
    onSignal?.('data');
  };

  const handleDownloadCsv = () => {
    if (!queryOutcome.ok || !queryOutcome.result.rows.length) return;
    const csv = datasetToCsv(queryOutcome.result.columns, queryOutcome.result.rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sakt_query_${activePresetId || 'custom'}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onCopy(csv, 'Exported query results to CSV');
  };

  const handleCopyJson = () => {
    if (!queryOutcome.ok) return;
    const json = JSON.stringify(queryOutcome.result.rows, null, 2);
    onCopy(json, 'Copied JSON query output to clipboard');
  };

  const handleEditorKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunSql();
    }
  };

  const activeResult = queryOutcome.result;
  const defaultMetric =
    activeResult?.numericColumns.find((c) =>
      /avg|score|pct|rate|total/i.test(c)
    ) ||
    activeResult?.numericColumns[0] ||
    null;
  const chartMetric =
    activeResult?.numericColumns.includes(selectedMetric)
      ? selectedMetric
      : defaultMetric;
  const maxChartValue = useMemo(() => {
    if (!activeResult || !chartMetric) return 100;
    const vals = activeResult.rows
      .map((r) => Number(r[chartMetric]))
      .filter((v) => Number.isFinite(v) && v > 0);
    return Math.max(1, ...vals);
  }, [activeResult, chartMetric]);

  const activeSchema =
    TABLE_SCHEMAS.find((t) => t.name === activeSchemaTable) || TABLE_SCHEMAS[0];

  return (
    <section id="datalab" className={`section ${isBand ? 'section-band' : ''}`}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{stepNumber} / Live Interactive Workbench</span>
          <h2 className="section-title">In-Browser SQL &amp; Data Cleaning Lab</h2>
          <p className="section-subtitle">
            Don&apos;t just read &ldquo;SQL &amp; Data Cleaning&rdquo; on a badge — test it live.
            Edit SQL queries, join relational tables, clean dirty outliers, visualize metrics, and
            export CSVs right here in your browser.
          </p>
        </div>

        {/* Pipeline Status & Data Cleaning Controls */}
        <div className="surface-card datalab-pipeline-bar">
          <div className="pipeline-status-info">
            <span className={`pipeline-badge ${isCleaned ? 'clean' : 'dirty'}`}>
              {isCleaned ? <CheckCircle2 size={15} /> : <AlertTriangle size={15} />}
              {isCleaned
                ? 'Pipeline Cleaned: Whitespace Trimmed, Nulls Imputed & Outliers Fixed'
                : 'Raw Data Mode: 5 Intentional Anomalies Loaded (-15, 112, NULL, whitespace)'}
            </span>
            <span className="pipeline-caption">
              Try clicking &ldquo;{isCleaned ? 'Restore Raw Anomalies' : 'Run Data Cleaning Pipeline'}
              &rdquo; while watching Subject Benchmarks or Dirty Data Audit!
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleCleaning}
            className={`btn btn-sm ${isCleaned ? 'btn-outline' : 'btn-primary'} clean-toggle-btn`}
          >
            {isCleaned ? <RotateCcw size={15} /> : <Wand2 size={15} />}
            <span>{isCleaned ? 'Restore Raw Anomalies' : 'Run Data Cleaning Pipeline'}</span>
          </button>
        </div>

        {/* Preset Query Bar */}
        <div className="preset-bar" role="group" aria-label="SQL Preset Queries">
          {SQL_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`preset-btn ${activePresetId === preset.id ? 'active' : ''}`}
              onClick={() => handleSelectPreset(preset)}
            >
              <Sparkles size={14} />
              <span>{preset.label}</span>
            </button>
          ))}
        </div>

        <div className="datalab-grid">
          {/* Left Pane: Editor + Schema */}
          <div className="surface-card datalab-editor-card">
            <div className="lab-pane-header">
              <div className="lab-pane-title">
                <Database size={16} />
                <span>SQL Query Editor</span>
              </div>
              <div className="lab-pane-actions">
                <button
                  type="button"
                  className="lab-mini-btn"
                  onClick={() => onCopy(sqlText, 'SQL query copied to clipboard')}
                >
                  <Copy size={13} /> Copy
                </button>
                <button
                  type="button"
                  className="lab-mini-btn"
                  onClick={() => handleSelectPreset(SQL_PRESETS[0])}
                >
                  <RotateCcw size={13} /> Reset
                </button>
                <button type="button" className="lab-run-btn" onClick={handleRunSql}>
                  <Play size={13} fill="currentColor" /> Run Query
                </button>
              </div>
            </div>

            <div className="sql-editor-wrap">
              <textarea
                className="sql-textarea"
                value={sqlText}
                onChange={(e) => {
                  setSqlText(e.target.value);
                  setActivePresetId('');
                }}
                onKeyDown={handleEditorKeyDown}
                rows={10}
                spellCheck={false}
                aria-label="Editable SQL Query"
              />
              <div className="sql-hint-bar">
                <span>Supports SELECT, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT</span>
                <kbd>Ctrl + Enter</kbd>
              </div>
            </div>

            <div className="schema-browser">
              <div className="schema-tabs" role="tablist" aria-label="Sandbox Relational Tables">
                {TABLE_SCHEMAS.map((tbl) => (
                  <button
                    key={tbl.name}
                    type="button"
                    role="tab"
                    aria-selected={activeSchemaTable === tbl.name}
                    className={`schema-tab ${activeSchemaTable === tbl.name ? 'active' : ''}`}
                    onClick={() => setActiveSchemaTable(tbl.name)}
                  >
                    <span>{tbl.name}</span>
                    <small>{sandbox.tables[tbl.name].length}</small>
                  </button>
                ))}
              </div>

              <div className="schema-details">
                <div className="schema-cols">
                  {activeSchema.columns.map((col) => (
                    <span className="mono-tag" key={col}>
                      {col}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="lab-mini-btn"
                  onClick={() => handleQuickQueryTable(activeSchema.name)}
                >
                  <Table2 size={13} /> Inspect {activeSchema.name}
                </button>
              </div>
            </div>
          </div>

          {/* Right Pane: Results, Live Chart & Exports */}
          <div className="surface-card datalab-results-card">
            <div className="lab-pane-header">
              <div className="lab-view-tabs" role="tablist" aria-label="Result Display Mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={resultView === 'table'}
                  className={`lab-view-tab ${resultView === 'table' ? 'active' : ''}`}
                  onClick={() => setResultView('table')}
                >
                  <Table2 size={14} /> Table
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={resultView === 'chart'}
                  className={`lab-view-tab ${resultView === 'chart' ? 'active' : ''}`}
                  onClick={() => setResultView('chart')}
                >
                  <BarChart3 size={14} /> Chart
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={resultView === 'json'}
                  className={`lab-view-tab ${resultView === 'json' ? 'active' : ''}`}
                  onClick={() => setResultView('json')}
                >
                  <Braces size={14} /> JSON
                </button>
              </div>

              <div className="lab-pane-actions">
                <button
                  type="button"
                  className="lab-mini-btn"
                  onClick={handleCopyJson}
                  disabled={!queryOutcome.ok}
                >
                  <Copy size={13} /> JSON
                </button>
                <button
                  type="button"
                  className="lab-mini-btn"
                  onClick={handleDownloadCsv}
                  disabled={!queryOutcome.ok || !activeResult?.rows.length}
                >
                  <Download size={13} /> Export CSV
                </button>
              </div>
            </div>

            {!queryOutcome.ok ? (
              <div className="lab-error-box" role="alert">
                <AlertTriangle size={18} />
                <div>
                  <strong>SQL Parse / Execution Error</strong>
                  <p>{queryOutcome.error}</p>
                </div>
              </div>
            ) : (
              <>
                <div className="telemetry-strip">
                  <span>
                    <strong>{activeResult.rowCount}</strong> rows returned
                  </span>
                  <span>
                    Runtime: <strong>{activeResult.executionMs} ms</strong>
                  </span>
                  <span>
                    Scanned: <strong>{activeResult.pipelineSummary.joinedRowsCount}</strong> &rarr;{' '}
                    Grouped: <strong>{activeResult.pipelineSummary.groupedCount}</strong>
                  </span>
                </div>

                {resultView === 'table' && (
                  <div className="lab-table-wrap">
                    {activeResult.rows.length === 0 ? (
                      <div className="lab-empty-clean">
                        <CheckCircle2 size={22} />
                        <strong>0 matching rows</strong>
                        <p>
                          If you ran the Dirty Data Audit after cleaning, this confirms all
                          anomalies have been resolved!
                        </p>
                      </div>
                    ) : (
                      <table className="lab-table">
                        <thead>
                          <tr>
                            {activeResult.columns.map((col) => (
                              <th key={col}>{col}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {activeResult.rows.map((row, idx) => (
                            <tr key={idx}>
                              {activeResult.columns.map((col) => {
                                const val = row[col];
                                const isNull = val === null || val === undefined;
                                const isOutlier =
                                  col.toLowerCase().includes('score') &&
                                  typeof val === 'number' &&
                                  (val < 0 || val > 100);
                                const isDirtySpace =
                                  typeof val === 'string' && val !== val.trim();
                                return (
                                  <td
                                    key={col}
                                    className={
                                      isNull || isOutlier || isDirtySpace ? 'cell-anomaly' : ''
                                    }
                                  >
                                    {isNull
                                      ? 'NULL'
                                      : isDirtySpace
                                        ? `"${val}"`
                                        : String(val)}
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}

                {resultView === 'chart' && (
                  <div className="lab-chart-panel">
                    {!chartMetric || activeResult.rows.length === 0 ? (
                      <div className="lab-empty-clean">
                        <BarChart3 size={22} />
                        <strong>No numeric series to plot</strong>
                        <p>
                          Run a query returning numeric columns (e.g. score, avg_score,
                          attendance_pct) to visualize the chart.
                        </p>
                      </div>
                    ) : (
                      <>
                        {activeResult.numericColumns.length > 1 && (
                          <div className="metric-switcher">
                            <span>Plot Metric:</span>
                            {activeResult.numericColumns.map((col) => (
                              <button
                                key={col}
                                type="button"
                                className={`metric-pill ${chartMetric === col ? 'active' : ''}`}
                                onClick={() => setSelectedMetric(col)}
                              >
                                {col}
                              </button>
                            ))}
                          </div>
                        )}
                        <div className="lab-bars-list">
                          {activeResult.rows.slice(0, 12).map((row, idx) => {
                            const label = activeResult.labelColumn
                              ? String(row[activeResult.labelColumn] ?? `Row ${idx + 1}`)
                              : `Row ${idx + 1}`;
                            const rawVal = Number(row[chartMetric]);
                            const pct = Number.isFinite(rawVal)
                              ? Math.max(2, Math.min(100, (Math.max(0, rawVal) / maxChartValue) * 100))
                              : 0;
                            return (
                              <div className="lab-bar-item" key={`${label}-${idx}`}>
                                <div className="lab-bar-meta">
                                  <span className="lab-bar-name">{label}</span>
                                  <strong className="lab-bar-val">
                                    {row[chartMetric] === null ? 'NULL' : row[chartMetric]}
                                  </strong>
                                </div>
                                <div className="lab-bar-track">
                                  <div
                                    className={`lab-bar-fill ${rawVal < 0 || rawVal > 100 ? 'anomaly' : ''}`}
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {resultView === 'json' && (
                  <pre className="lab-json-pre">
                    <code>{JSON.stringify(activeResult.rows, null, 2)}</code>
                  </pre>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataLab;
