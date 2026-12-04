/**
 * Lightweight browser-native SQL query parser, evaluator, and data-cleaning sandbox
 * built for demonstrating relational querying, aggregations, and data cleaning workflows.
 */

const RAW_STUDENTS = [
  { student_id: 101, name: 'Aiman Hakim', class_name: '5 Al-Farabi', stream: 'Primary', attendance_pct: 96.0 },
  { student_id: 102, name: 'Nurul Izzah', class_name: '5 Al-Farabi', stream: 'Primary', attendance_pct: 98.5 },
  { student_id: 103, name: 'Danish Irfan', class_name: '5 Al-Farabi', stream: 'Primary', attendance_pct: 74.0 },
  { student_id: 104, name: 'Siti Aisyah', class_name: '5 Al-Khawarizmi', stream: 'Primary', attendance_pct: 94.0 },
  { student_id: 105, name: 'Muhammad Haziq', class_name: '5 Al-Khawarizmi', stream: 'Primary', attendance_pct: 68.5 },
  { student_id: 106, name: 'Puteri Balqis', class_name: '5 Al-Khawarizmi', stream: 'Primary', attendance_pct: 91.5 },
  { student_id: 107, name: 'Zulfikar Azmi', class_name: '6 Ibnu Sina', stream: 'Senior', attendance_pct: 95.0 },
  { student_id: 108, name: 'Hana Sofea', class_name: '6 Ibnu Sina', stream: 'Senior', attendance_pct: 97.0 },
  { student_id: 109, name: 'Faris Naufal', class_name: '6 Ibnu Sina', stream: 'Senior', attendance_pct: 79.0 },
  { student_id: 110, name: 'Amira Batrisyia', class_name: '6 Ibnu Sina', stream: 'Senior', attendance_pct: 93.5 },
];

const RAW_ASSESSMENTS_DIRTY = [
  { assessment_id: 1, student_id: 101, subject: 'Tauhid', assessment_type: 'Written', score: 86 },
  { assessment_id: 2, student_id: 101, subject: 'Feqah', assessment_type: 'Written', score: 82 },
  { assessment_id: 3, student_id: 101, subject: 'Amali', assessment_type: 'Practical', score: 90 },
  { assessment_id: 4, student_id: 102, subject: 'Tauhid', assessment_type: 'Written', score: 94 },
  { assessment_id: 5, student_id: 102, subject: 'Feqah', assessment_type: 'Written', score: 91 },
  { assessment_id: 6, student_id: 102, subject: 'Akhlak', assessment_type: 'Written', score: 95 },
  { assessment_id: 7, student_id: 103, subject: '  Tauhid ', assessment_type: 'Written', score: 42 },
  { assessment_id: 8, student_id: 103, subject: 'Feqah', assessment_type: 'Written', score: -15 },
  { assessment_id: 9, student_id: 103, subject: 'Amali', assessment_type: 'Practical', score: 48 },
  { assessment_id: 10, student_id: 104, subject: 'Tauhid', assessment_type: 'Written', score: 85 },
  { assessment_id: 11, student_id: 104, subject: 'Akhlak', assessment_type: 'Written', score: 89 },
  { assessment_id: 12, student_id: 105, subject: 'Tauhid', assessment_type: 'Written', score: null },
  { assessment_id: 13, student_id: 105, subject: 'Feqah', assessment_type: 'Written', score: 38 },
  { assessment_id: 14, student_id: 105, subject: 'Amali', assessment_type: 'Practical', score: 44 },
  { assessment_id: 15, student_id: 106, subject: '  Akhlak ', assessment_type: 'Written', score: 112 },
  { assessment_id: 16, student_id: 106, subject: 'Sirah', assessment_type: 'Written', score: 84 },
  { assessment_id: 17, student_id: 107, subject: 'Tauhid', assessment_type: 'Written', score: 88 },
  { assessment_id: 18, student_id: 107, subject: 'Sirah', assessment_type: 'Written', score: 81 },
  { assessment_id: 19, student_id: 108, subject: 'Akhlak', assessment_type: 'Written', score: 96 },
  { assessment_id: 20, student_id: 108, subject: 'Amali', assessment_type: 'Practical', score: 93 },
  { assessment_id: 21, student_id: 109, subject: 'Feqah', assessment_type: 'Written', score: 54 },
  { assessment_id: 22, student_id: 109, subject: 'Sirah', assessment_type: 'Written', score: 58 },
  { assessment_id: 23, student_id: 110, subject: 'Tauhid', assessment_type: 'Written', score: 83 },
  { assessment_id: 24, student_id: 110, subject: 'Amali', assessment_type: 'Practical', score: 87 },
];

const RAW_ATTENDANCE = [
  { attendance_id: 1, student_id: 101, month: 'Aug', days_present: 20, days_total: 21 },
  { attendance_id: 2, student_id: 102, month: 'Aug', days_present: 21, days_total: 21 },
  { attendance_id: 3, student_id: 103, month: 'Aug', days_present: 15, days_total: 21 },
  { attendance_id: 4, student_id: 104, month: 'Aug', days_present: 20, days_total: 21 },
  { attendance_id: 5, student_id: 105, month: 'Aug', days_present: 14, days_total: 21 },
  { attendance_id: 6, student_id: 106, month: 'Aug', days_present: 19, days_total: 21 },
  { attendance_id: 7, student_id: 107, month: 'Aug', days_present: 20, days_total: 21 },
  { attendance_id: 8, student_id: 108, month: 'Aug', days_present: 20, days_total: 21 },
  { attendance_id: 9, student_id: 109, month: 'Aug', days_present: 16, days_total: 21 },
  { attendance_id: 10, student_id: 110, month: 'Aug', days_present: 20, days_total: 21 },
];

/**
 * Generates either the raw ingested dataset (containing intentional dirty anomalies)
 * or the cleaned, normalized dataset with a structured audit log of fixed rows.
 */
export function buildSandboxTables(isCleaned = true) {
  let trimmedSubjects = 0;
  let clampedOutliers = 0;
  let imputedNulls = 0;

  // Compute valid mean for imputation per SAKT assessment cleansing rule
  const validScores = RAW_ASSESSMENTS_DIRTY.map((r) => r.score).filter(
    (s) => typeof s === 'number' && s >= 0 && s <= 100
  );
  const validAvg = Math.round(validScores.reduce((acc, v) => acc + v, 0) / validScores.length);

  const assessments = RAW_ASSESSMENTS_DIRTY.map((row) => {
    if (!isCleaned) return { ...row };

    const next = { ...row };
    if (next.subject !== next.subject.trim()) {
      next.subject = next.subject.trim();
      trimmedSubjects += 1;
    }
    if (next.score === null || next.score === undefined) {
      next.score = 45; // Flagged recovery baseline instead of null
      imputedNulls += 1;
    } else if (next.score < 0) {
      next.score = Math.abs(next.score);
      clampedOutliers += 1;
    } else if (next.score > 100) {
      next.score = 100;
      clampedOutliers += 1;
    }
    return next;
  });

  return {
    tables: {
      students: RAW_STUDENTS.map((r) => ({ ...r })),
      assessments,
      attendance: RAW_ATTENDANCE.map((r) => ({ ...r })),
    },
    cleaningReport: {
      isCleaned,
      anomaliesCount: isCleaned ? 0 : 5,
      trimmedSubjects,
      clampedOutliers,
      imputedNulls,
      referenceValidMean: validAvg,
    },
  };
}

export const SQL_PRESETS = [
  {
    id: 'risk-detection',
    label: 'Academic Risk Scan',
    description: 'Finds students below 65 average score by joining students and assessments.',
    sql: `-- Early Academic Risk Detection (JOIN + GROUP BY + HAVING)
SELECT
  s.name,
  s.class_name,
  s.attendance_pct,
  ROUND(AVG(a.score), 1) AS avg_score,
  COUNT(a.score) AS exams_taken
FROM students s
JOIN assessments a ON s.student_id = a.student_id
GROUP BY s.name, s.class_name, s.attendance_pct
HAVING AVG(a.score) < 65
ORDER BY avg_score ASC;`,
  },
  {
    id: 'subject-stats',
    label: 'Subject Benchmarks',
    description: 'Aggregates average, lowest, and highest score across SAKT subjects.',
    sql: `-- Subject Performance Distribution (GROUP BY + Aggregates)
SELECT
  a.subject,
  COUNT(*) AS entries,
  ROUND(AVG(a.score), 1) AS avg_score,
  MIN(a.score) AS min_score,
  MAX(a.score) AS max_score
FROM assessments a
GROUP BY a.subject
ORDER BY avg_score DESC;`,
  },
  {
    id: 'top-cohort',
    label: 'Top 5 Leaderboard',
    description: 'Ranks the highest performing students across written and practical marks.',
    sql: `-- Automated Class Standing Leaderboard (Top 5)
SELECT
  s.name,
  s.class_name,
  ROUND(AVG(a.score), 1) AS avg_score,
  s.attendance_pct
FROM students s
JOIN assessments a ON s.student_id = a.student_id
GROUP BY s.name, s.class_name, s.attendance_pct
ORDER BY avg_score DESC
LIMIT 5;`,
  },
  {
    id: 'anomaly-audit',
    label: 'Dirty Data Audit',
    description: 'Scans for missing nulls or out-of-range marks before/after Data Cleaning.',
    sql: `-- Data Cleaning Quality Audit (IS NULL or Out-of-Range)
SELECT
  a.assessment_id,
  s.name,
  a.subject,
  a.score
FROM assessments a
JOIN students s ON a.student_id = s.student_id
WHERE a.score IS NULL OR a.score < 0 OR a.score > 100;`,
  },
];

// ---- Tokenizer & Clause Helpers ----

function stripCommentsAndNormalize(sql) {
  const withoutComments = sql
    .split('\n')
    .map((line) => {
      let inSingle = false;
      for (let i = 0; i < line.length - 1; i++) {
        if (line[i] === "'") inSingle = !inSingle;
        if (!inSingle && line[i] === '-' && line[i + 1] === '-') {
          return line.slice(0, i);
        }
      }
      return line;
    })
    .join(' ');
  return withoutComments.trim().replace(/;+\s*$/, '').replace(/\s+/g, ' ');
}

function splitTopLevelCommas(str) {
  const parts = [];
  let depth = 0;
  let inSingle = false;
  let start = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === "'") inSingle = !inSingle;
    else if (!inSingle) {
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);
      else if (ch === ',' && depth === 0) {
        parts.push(str.slice(start, i).trim());
        start = i + 1;
      }
    }
  }
  const tail = str.slice(start).trim();
  if (tail) parts.push(tail);
  return parts;
}

function findKeywordIndex(sql, keywords, startIdx = 0) {
  let depth = 0;
  let inSingle = false;
  const upper = sql.toUpperCase();
  for (let i = startIdx; i < sql.length; i++) {
    const ch = sql[i];
    if (ch === "'") inSingle = !inSingle;
    else if (!inSingle) {
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);
      else if (depth === 0) {
        for (const kw of keywords) {
          const prevOk = i === 0 || /\s|,|\)/.test(sql[i - 1]);
          const nextIdx = i + kw.length;
          const nextOk = nextIdx >= sql.length || /\s|\(|;/.test(sql[nextIdx]);
          if (prevOk && nextOk && upper.slice(i, nextIdx) === kw) {
            return { index: i, keyword: kw };
          }
        }
      }
    }
  }
  return null;
}

function parseSqlClauses(cleanSql) {
  if (!/^SELECT\s+/i.test(cleanSql)) {
    throw new Error('Query must start with SELECT ... FROM <table_name>.');
  }
  const fromMatch = findKeywordIndex(cleanSql, ['FROM'], 6);
  if (!fromMatch) {
    throw new Error('Missing FROM clause. Specify a table (students, assessments, attendance).');
  }

  const selectClause = cleanSql.slice(6, fromMatch.index).trim();
  const restStart = fromMatch.index + 4;

  const stopKeywords = ['WHERE', 'GROUP BY', 'HAVING', 'ORDER BY', 'LIMIT'];
  const firstStop = findKeywordIndex(cleanSql, stopKeywords, restStart);
  const fromSection = (firstStop ? cleanSql.slice(restStart, firstStop.index) : cleanSql.slice(restStart)).trim();

  const clauses = { selectClause, fromSection, where: null, groupBy: null, having: null, orderBy: null, limit: null };

  let cursor = firstStop;
  while (cursor) {
    const kw = cursor.keyword;
    const contentStart = cursor.index + kw.length;
    const nextCursor = findKeywordIndex(cleanSql, stopKeywords, contentStart);
    const content = (nextCursor ? cleanSql.slice(contentStart, nextCursor.index) : cleanSql.slice(contentStart)).trim();
    if (kw === 'WHERE') clauses.where = content;
    else if (kw === 'GROUP BY') clauses.groupBy = content;
    else if (kw === 'HAVING') clauses.having = content;
    else if (kw === 'ORDER BY') clauses.orderBy = content;
    else if (kw === 'LIMIT') clauses.limit = content;
    cursor = nextCursor;
  }

  return clauses;
}

function parseFromAndJoins(fromSection, tables) {
  const joinRegex = /\b(?:INNER\s+JOIN|LEFT\s+JOIN|JOIN)\b/gi;
  const parts = [];
  const matches = [...fromSection.matchAll(joinRegex)];
  if (matches.length === 0) {
    parts.push({ type: 'BASE', text: fromSection.trim() });
  } else {
    parts.push({ type: 'BASE', text: fromSection.slice(0, matches[0].index).trim() });
    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];
      const start = m.index + m[0].length;
      const end = i + 1 < matches.length ? matches[i + 1].index : fromSection.length;
      const isLeft = /LEFT/i.test(m[0]);
      parts.push({ type: isLeft ? 'LEFT_JOIN' : 'INNER_JOIN', text: fromSection.slice(start, end).trim() });
    }
  }

  const parseTableRef = (ref) => {
    const tokens = ref.split(/\s+/).filter(Boolean);
    const tableName = tokens[0]?.toLowerCase();
    if (!tableName || !tables[tableName]) {
      const available = Object.keys(tables).join(', ');
      throw new Error(`Unknown table "${tokens[0] || ''}". Available tables: ${available}.`);
    }
    let alias = tableName;
    if (tokens.length >= 2) {
      if (tokens[1].toUpperCase() === 'AS' && tokens[2]) alias = tokens[2].toLowerCase();
      else if (tokens[1].toUpperCase() !== 'ON') alias = tokens[1].toLowerCase();
    }
    return { tableName, alias };
  };

  const baseRef = parseTableRef(parts[0].text);
  const aliases = { [baseRef.alias]: baseRef.tableName, [baseRef.tableName]: baseRef.tableName };
  let combinedRows = tables[baseRef.tableName].map((r) => prefixRow(r, baseRef.alias));

  for (let i = 1; i < parts.length; i++) {
    const joinPart = parts[i];
    const onMatch = /\s+ON\s+/i.exec(joinPart.text);
    if (!onMatch) {
      throw new Error('JOIN clause requires ON <left_col> = <right_col>.');
    }
    const tablePart = joinPart.text.slice(0, onMatch.index).trim();
    const onCondition = joinPart.text.slice(onMatch.index + onMatch[0].length).trim();
    const eqParts = onCondition.split('=').map((s) => s.trim());
    if (eqParts.length !== 2) {
      throw new Error(`Unsupported JOIN ON condition "${onCondition}". Expected equality like s.student_id = a.student_id.`);
    }

    const joinRef = parseTableRef(tablePart);
    aliases[joinRef.alias] = joinRef.tableName;
    aliases[joinRef.tableName] = joinRef.tableName;

    const rightRows = tables[joinRef.tableName].map((r) => prefixRow(r, joinRef.alias));
    const nextCombined = [];

    for (const leftRow of combinedRows) {
      let matchedAny = false;
      for (const rightRow of rightRows) {
        const merged = { ...leftRow, ...rightRow };
        const lv = resolveIdentifier(eqParts[0], leftRow);
        const rv = resolveIdentifier(eqParts[1], rightRow);
        if (lv !== undefined && rv !== undefined && lv === rv) {
          nextCombined.push(merged);
          matchedAny = true;
        }
      }
      if (!matchedAny && joinPart.type === 'LEFT_JOIN') {
        nextCombined.push({ ...leftRow });
      }
    }
    combinedRows = nextCombined;
  }

  return { rows: combinedRows, aliases };
}

function prefixRow(row, alias) {
  const out = { _raw: row };
  for (const [k, v] of Object.entries(row)) {
    out[`${alias}.${k}`] = v;
    if (!(k in out)) out[k] = v;
  }
  return out;
}

function resolveIdentifier(expr, row) {
  const clean = expr.trim().toLowerCase();
  if (clean in row) return row[clean];
  // Fallback exact suffix lookup
  for (const [k, v] of Object.entries(row)) {
    if (k === '_raw') continue;
    if (k.toLowerCase() === clean) return v;
  }
  const bare = clean.includes('.') ? clean.split('.').pop() : clean;
  for (const [k, v] of Object.entries(row)) {
    if (k === '_raw') continue;
    const keyBare = k.includes('.') ? k.split('.').pop() : k;
    if (keyBare.toLowerCase() === bare) return v;
  }
  return undefined;
}

function parseLiteral(token) {
  const t = token.trim();
  if (/^NULL$/i.test(t)) return null;
  if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"'))) {
    return t.slice(1, -1);
  }
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  return undefined;
}

function evalScalarOrAggregate(exprText, groupRows, aliasContextRow) {
  const trimmed = exprText.trim();

  // Check ROUND(inner, digits)
  const roundMatch = /^ROUND\s*\((.+),\s*(\d+)\s*\)$/i.exec(trimmed);
  if (roundMatch) {
    const val = evalScalarOrAggregate(roundMatch[1], groupRows, aliasContextRow);
    const digits = Number(roundMatch[2]);
    if (typeof val !== 'number' || Number.isNaN(val)) return null;
    const factor = 10 ** digits;
    return Math.round(val * factor) / factor;
  }

  // Check aggregate functions
  const aggMatch = /^(COUNT|AVG|SUM|MIN|MAX)\s*\(\s*([^)]+)\s*\)$/i.exec(trimmed);
  if (aggMatch) {
    const fn = aggMatch[1].toUpperCase();
    const arg = aggMatch[2].trim();
    if (fn === 'COUNT') {
      if (arg === '*') return groupRows.length;
      return groupRows.filter((r) => {
        const v = resolveIdentifier(arg, r);
        return v !== null && v !== undefined;
      }).length;
    }
    const nums = groupRows
      .map((r) => resolveIdentifier(arg, r))
      .filter((v) => typeof v === 'number' && !Number.isNaN(v));
    if (nums.length === 0) return null;
    if (fn === 'SUM') return nums.reduce((a, b) => a + b, 0);
    if (fn === 'AVG') return nums.reduce((a, b) => a + b, 0) / nums.length;
    if (fn === 'MIN') return Math.min(...nums);
    if (fn === 'MAX') return Math.max(...nums);
  }

  const lit = parseLiteral(trimmed);
  if (lit !== undefined) return lit;

  if (aliasContextRow && trimmed.toLowerCase() in aliasContextRow) {
    return aliasContextRow[trimmed.toLowerCase()];
  }
  const sourceRow = groupRows[0] || {};
  return resolveIdentifier(trimmed, sourceRow);
}

function splitBooleanTop(expr, operator) {
  const parts = [];
  let depth = 0;
  let inSingle = false;
  let start = 0;
  const upper = expr.toUpperCase();
  const len = operator.length;

  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (ch === "'") inSingle = !inSingle;
    else if (!inSingle) {
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);
      else if (depth === 0) {
        const prevOk = i === 0 || /\s/.test(expr[i - 1]);
        const nextOk = i + len < expr.length && /\s/.test(expr[i + len]);
        if (prevOk && nextOk && upper.slice(i, i + len) === operator) {
          parts.push(expr.slice(start, i).trim());
          start = i + len;
          i += len - 1;
        }
      }
    }
  }
  parts.push(expr.slice(start).trim());
  return parts;
}

function evaluateCondition(condExpr, groupRows, aliasContextRow = null) {
  let expr = condExpr.trim();
  if (!expr) return true;

  // Unwrap balanced outer parens
  while (expr.startsWith('(') && expr.endsWith(')')) {
    let depth = 0;
    let wrapsAll = true;
    for (let i = 0; i < expr.length; i++) {
      if (expr[i] === '(') depth++;
      else if (expr[i] === ')') depth--;
      if (depth === 0 && i < expr.length - 1) {
        wrapsAll = false;
        break;
      }
    }
    if (!wrapsAll) break;
    expr = expr.slice(1, -1).trim();
  }

  const orParts = splitBooleanTop(expr, 'OR');
  if (orParts.length > 1) {
    return orParts.some((p) => evaluateCondition(p, groupRows, aliasContextRow));
  }

  const andParts = splitBooleanTop(expr, 'AND');
  if (andParts.length > 1) {
    return andParts.every((p) => evaluateCondition(p, groupRows, aliasContextRow));
  }

  // IS NOT NULL / IS NULL
  const isNotNull = /^(.+?)\s+IS\s+NOT\s+NULL$/i.exec(expr);
  if (isNotNull) {
    const val = evalScalarOrAggregate(isNotNull[1], groupRows, aliasContextRow);
    return val !== null && val !== undefined;
  }
  const isNull = /^(.+?)\s+IS\s+NULL$/i.exec(expr);
  if (isNull) {
    const val = evalScalarOrAggregate(isNull[1], groupRows, aliasContextRow);
    return val === null || val === undefined;
  }

  // LIKE
  const likeMatch = /^(.+?)\s+LIKE\s+(.+)$/i.exec(expr);
  if (likeMatch) {
    const lv = evalScalarOrAggregate(likeMatch[1], groupRows, aliasContextRow);
    const rv = evalScalarOrAggregate(likeMatch[2], groupRows, aliasContextRow);
    if (lv === null || lv === undefined || typeof rv !== 'string') return false;
    const regexStr = '^' + rv.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*') + '$';
    return new RegExp(regexStr, 'i').test(String(lv));
  }

  // Comparison operators
  const compMatch = /^(.+?)\s*(>=|<=|<>|!=|=|>|<)\s*(.+)$/.exec(expr);
  if (!compMatch) {
    throw new Error(`Invalid condition expression "${expr}".`);
  }

  const lv = evalScalarOrAggregate(compMatch[1], groupRows, aliasContextRow);
  const op = compMatch[2];
  const rv = evalScalarOrAggregate(compMatch[3], groupRows, aliasContextRow);

  if (lv === null || lv === undefined || rv === null || rv === undefined) return false;
  if (op === '=') return lv == rv; // eslint-disable-line eqeqeq
  if (op === '!=' || op === '<>') return lv != rv; // eslint-disable-line eqeqeq
  if (op === '>') return Number(lv) > Number(rv);
  if (op === '<') return Number(lv) < Number(rv);
  if (op === '>=') return Number(lv) >= Number(rv);
  if (op === '<=') return Number(lv) <= Number(rv);
  return false;
}

export function executeSqlQuery(sqlText, tables) {
  const startedAt = performance.now();
  const cleanSql = stripCommentsAndNormalize(sqlText);
  if (!cleanSql) {
    throw new Error('SQL editor is empty. Enter a SELECT query or pick a preset.');
  }

  const clauses = parseSqlClauses(cleanSql);
  const { rows: joinedRows } = parseFromAndJoins(clauses.fromSection, tables);

  // WHERE filter (row-level)
  const filteredRows = clauses.where
    ? joinedRows.filter((row) => evaluateCondition(clauses.where, [row]))
    : joinedRows;

  // Parse SELECT list
  const selectParts = splitTopLevelCommas(clauses.selectClause);
  const hasAggregate = selectParts.some((p) => /\b(COUNT|AVG|SUM|MIN|MAX)\s*\(/i.test(p));

  const parsedSelect = selectParts.map((part) => {
    const asMatch = /^(.+?)\s+AS\s+([a-zA-Z_][a-zA-Z0-9_]*)$/i.exec(part);
    if (asMatch) {
      return { expr: asMatch[1].trim(), label: asMatch[2].trim() };
    }
    if (part.trim() === '*') return { expr: '*', label: '*' };
    const bare = part.trim().includes('.') && !part.includes('(') ? part.trim().split('.').pop() : part.trim();
    return { expr: part.trim(), label: bare };
  });

  // Grouping
  let groups = [];
  if (clauses.groupBy) {
    const groupCols = splitTopLevelCommas(clauses.groupBy);
    const map = new Map();
    for (const row of filteredRows) {
      const keyParts = groupCols.map((gc) => {
        const val = resolveIdentifier(gc, row);
        return val === undefined ? '__UNDEF__' : JSON.stringify(val);
      });
      const mapKey = keyParts.join('|');
      if (!map.has(mapKey)) map.set(mapKey, []);
      map.get(mapKey).push(row);
    }
    groups = [...map.values()];
  } else if (hasAggregate) {
    groups = filteredRows.length > 0 ? [filteredRows] : [];
  } else {
    groups = filteredRows.map((r) => [r]);
  }

  // Projection + HAVING
  let resultRows = [];
  let outputColumns = [];

  if (parsedSelect.length === 1 && parsedSelect[0].expr === '*') {
    const seenCols = new Set();
    for (const r of filteredRows) {
      for (const k of Object.keys(r)) {
        if (k === '_raw' || k.includes('.')) continue;
        seenCols.add(k);
      }
    }
    outputColumns = [...seenCols];
    resultRows = filteredRows.map((r) => {
      const obj = {};
      for (const col of outputColumns) obj[col] = r[col] ?? null;
      return obj;
    });
  } else {
    outputColumns = parsedSelect.map((s) => s.label);
    for (const group of groups) {
      const projected = {};
      const aliasLookup = {};
      for (const sel of parsedSelect) {
        const val = evalScalarOrAggregate(sel.expr, group, aliasLookup);
        projected[sel.label] = val === undefined ? null : val;
        aliasLookup[sel.label.toLowerCase()] = projected[sel.label];
      }
      if (clauses.having) {
        if (!evaluateCondition(clauses.having, group, aliasLookup)) continue;
      }
      resultRows.push(projected);
    }
  }

  // ORDER BY
  if (clauses.orderBy) {
    const orderSpecs = splitTopLevelCommas(clauses.orderBy).map((spec) => {
      const m = /^(.+?)(?:\s+(ASC|DESC))?$/i.exec(spec.trim());
      return { col: m[1].trim(), dir: (m[2] || 'ASC').toUpperCase() };
    });
    resultRows.sort((a, b) => {
      for (const spec of orderSpecs) {
        const bare = spec.col.includes('.') ? spec.col.split('.').pop() : spec.col;
        const va = a[spec.col] ?? a[bare];
        const vb = b[spec.col] ?? b[bare];
        if (va === vb) continue;
        if (va === null || va === undefined) return 1;
        if (vb === null || vb === undefined) return -1;
        const cmp =
          typeof va === 'number' && typeof vb === 'number'
            ? va - vb
            : String(va).localeCompare(String(vb));
        if (cmp !== 0) return spec.dir === 'DESC' ? -cmp : cmp;
      }
      return 0;
    });
  }

  // LIMIT
  if (clauses.limit) {
    const limitNum = parseInt(clauses.limit, 10);
    if (!Number.isFinite(limitNum) || limitNum < 0) {
      throw new Error(`Invalid LIMIT value "${clauses.limit}".`);
    }
    resultRows = resultRows.slice(0, limitNum);
  }

  const numericColumns = outputColumns.filter(
    (col) =>
      resultRows.length > 0 &&
      resultRows.some((r) => typeof r[col] === 'number' && !Number.isNaN(r[col])) &&
      !col.toLowerCase().endsWith('_id')
  );
  const labelColumn =
    outputColumns.find((c) => !numericColumns.includes(c)) || outputColumns[0] || null;

  const executionMs = Math.max(0.1, Number((performance.now() - startedAt).toFixed(2)));

  return {
    columns: outputColumns,
    rows: resultRows,
    rowCount: resultRows.length,
    executionMs,
    numericColumns,
    labelColumn,
    pipelineSummary: {
      joinedRowsCount: joinedRows.length,
      filteredRowsCount: filteredRows.length,
      groupedCount: groups.length,
      hasOrder: Boolean(clauses.orderBy),
      limitApplied: clauses.limit ? parseInt(clauses.limit, 10) : null,
    },
  };
}

export function datasetToCsv(columns, rows) {
  const escapeCell = (val) => {
    if (val === null || val === undefined) return '';
    const str = String(val);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const header = columns.map(escapeCell).join(',');
  const lines = rows.map((row) => columns.map((c) => escapeCell(row[c])).join(','));
  return [header, ...lines].join('\n');
}
