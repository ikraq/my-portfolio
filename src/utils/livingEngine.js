/**
 * Adaptive Living UI Engine:
 * Computes circadian context, behavioral affinity, natural-language / voice layout intents,
 * adaptive copy tone, and section priority ordering with strict UX guardrails.
 */

export const MOOD_PALETTES = {
  auto: {
    id: 'auto',
    label: 'Auto (Time & Context)',
    description: 'Adapts contrast warmth & focus tone based on your local clock and active view.',
  },
  'obsidian-cyan': {
    id: 'obsidian-cyan',
    label: 'Obsidian Cyan',
    theme: 'dark',
    dataMood: 'obsidian',
    description: 'High-contrast dark studio palette with electric cyan and indigo accents.',
  },
  'midnight-amber': {
    id: 'midnight-amber',
    label: 'Midnight Comfort',
    theme: 'dark',
    dataMood: 'midnight',
    description: 'Low-glare warm teal & amber contrast tailored for late-night reading.',
  },
  'daylight-ivory': {
    id: 'daylight-ivory',
    label: 'Daylight Ivory',
    theme: 'light',
    dataMood: 'daylight',
    description: 'Crisp editorial off-white surface with cobalt ink hierarchy.',
  },
};

export const LAYOUT_MODES = {
  exploratory: {
    id: 'exploratory',
    label: 'Living Default',
    badge: 'Balanced Explorer',
    sectionOrder: ['education', 'skills', 'projects', 'datalab', 'experience', 'contact'],
    hiddenSections: [],
  },
  'data-focus': {
    id: 'data-focus',
    label: 'Data Scientist Lens',
    badge: 'Data & SQL Priority',
    sectionOrder: ['datalab', 'skills', 'projects', 'education', 'experience', 'contact'],
    hiddenSections: [],
  },
  'swe-focus': {
    id: 'swe-focus',
    label: 'Software Eng Lens',
    badge: 'Architecture Priority',
    sectionOrder: ['projects', 'skills', 'datalab', 'experience', 'education', 'contact'],
    hiddenSections: [],
  },
  essentials: {
    id: 'essentials',
    label: 'Essentials Only',
    badge: 'Decluttered Brief',
    sectionOrder: ['experience', 'education', 'projects', 'contact'],
    hiddenSections: ['skills', 'datalab'],
  },
  editorial: {
    id: 'editorial',
    label: 'Editorial Reading',
    badge: 'Magazine Flow',
    sectionOrder: ['education', 'experience', 'projects', 'skills', 'datalab', 'contact'],
    hiddenSections: [],
  },
};

export function detectCircadianContext(hour = new Date().getHours()) {
  if (hour >= 6 && hour < 12) {
    return { period: 'morning', label: 'Morning Clarity', suggestedMood: 'daylight-ivory' };
  }
  if (hour >= 12 && hour < 18) {
    return { period: 'afternoon', label: 'Afternoon Focus', suggestedMood: 'obsidian-cyan' };
  }
  if (hour >= 18 && hour < 22) {
    return { period: 'evening', label: 'Evening Obsidian', suggestedMood: 'obsidian-cyan' };
  }
  return { period: 'night', label: 'Midnight Comfort', suggestedMood: 'midnight-amber' };
}

export function getAdaptiveHeroCopy(layoutMode, urgencyMode = false) {
  if (urgencyMode || layoutMode === 'essentials') {
    return {
      eyebrow: 'Available 3 Aug 2026 – 15 Jan 2027 • Decluttered Executive View',
      headlineLead: 'Ready to ship software &',
      headlineAccent: 'measurable data value.',
      subtitleLead:
        'Mohamad Ikraq Izhar — Final-year UTHM Software Engineering student (CGPA 3.29) prepared for a 6-month industrial training placement.',
      primaryCta: 'Jump to Resume & Contact',
    };
  }
  if (layoutMode === 'data-focus') {
    return {
      eyebrow: 'Data Analytics Morph • SQL Lab Elevated Next',
      headlineLead: 'Turning raw records into',
      headlineAccent: 'predictive clarity.',
      subtitleLead:
        'Focused on SQL, Python, SAS Viya, Power BI, and relational analytics pipelines — with the Live SQL Workbench prioritized below.',
      primaryCta: 'Open Live SQL Lab',
    };
  }
  if (layoutMode === 'swe-focus') {
    return {
      eyebrow: 'Software Engineering Morph • SAKT Case Study Next',
      headlineLead: 'Architecting secure systems',
      headlineAccent: 'built to scale.',
      subtitleLead:
        'Focused on React, TypeScript, PostgreSQL Row-Level Security (RLS), and full-lifecycle SRS/UML software architecture.',
      primaryCta: 'Explore SAKT Case Study',
    };
  }
  if (layoutMode === 'editorial') {
    return {
      eyebrow: 'Editorial Reading View • Narrative Flow Active',
      headlineLead: 'An engineering story of',
      headlineAccent: 'code, data & craft.',
      subtitleLead:
        'Mohamad Ikraq Izhar — tracing a path from UiTM Computer Science & Mathematics to UTHM Software Engineering and Data Science.',
      primaryCta: 'Read Academic Journey',
    };
  }
  return {
    eyebrow: 'Seeking 6-Month Internship (3 Aug 2026 – 15 Jan 2027)',
    headlineLead: 'Building data-driven software with',
    headlineAccent: 'analytical precision.',
    subtitleLead:
      'Final-year Software Engineering student at Universiti Tun Hussein Onn Malaysia (UTHM) specializing in Data Analytics, Data Science, and Full-Stack Development.',
    primaryCta: 'Explore SAKT Project',
  };
}

/**
 * Parses natural-language voice or typed layout commands into concrete UI morph patches.
 */
export function parseLayoutIntent(rawText) {
  const text = String(rawText || '').trim().toLowerCase();
  if (!text) {
    return {
      ok: false,
      message: 'Please enter or speak a command (e.g., "strip to essentials" or "focus on data").',
    };
  }

  const patch = {};
  const matchedLabels = [];

  if (/\b(reset|restore|default|normal|original)\b/.test(text)) {
    return {
      ok: true,
      reset: true,
      summary: 'Restored default Living UI layout, density, and theme.',
    };
  }

  if (/\b(essential|essentials|strip|minimal|declutter|clean up|simplify|simple|concise|brief|short)\b/.test(text)) {
    patch.layoutMode = 'essentials';
    patch.density = 'compact';
    matchedLabels.push('Essentials Decluttered View');
  } else if (/\b(editorial|magazine|story|narrative|reading|article|calm)\b/.test(text)) {
    patch.layoutMode = 'editorial';
    patch.density = 'editorial';
    matchedLabels.push('Editorial Narrative View');
  } else if (/\b(data|analyst|scientist|analytics|sql|sas|power bi|python)\b/.test(text)) {
    patch.layoutMode = 'data-focus';
    matchedLabels.push('Data Scientist Lens');
  } else if (/\b(software|engineer|engineering|swe|full\s?stack|code|dev|react|sakt|system)\b/.test(text)) {
    patch.layoutMode = 'swe-focus';
    matchedLabels.push('Software Engineering Lens');
  }

  if (/\b(compact|dense|tight)\b/.test(text)) {
    patch.density = 'compact';
    matchedLabels.push('Compact Density');
  } else if (/\b(comfortable|spacious|relaxed)\b/.test(text)) {
    patch.density = 'comfortable';
    matchedLabels.push('Comfortable Density');
  }

  if (/\b(urgent|urgency|hire|recruiter|fast)\b/.test(text)) {
    patch.urgencyMode = true;
    if (!patch.layoutMode) patch.layoutMode = 'essentials';
    matchedLabels.push('Hiring Urgency Tone');
  }

  if (/\b(light|daylight|bright|white|morning)\b/.test(text)) {
    patch.moodId = 'daylight-ivory';
    matchedLabels.push('Daylight Ivory Palette');
  } else if (/\b(midnight|night|amber|warm|late)\b/.test(text)) {
    patch.moodId = 'midnight-amber';
    matchedLabels.push('Midnight Comfort Palette');
  } else if (/\b(dark|obsidian|cyan)\b/.test(text)) {
    patch.moodId = 'obsidian-cyan';
    matchedLabels.push('Obsidian Cyan Palette');
  }

  if (matchedLabels.length === 0) {
    return {
      ok: false,
      message:
        'Could not match that layout request. Try: "strip to essentials", "editorial view", "focus on data", "software view", "midnight mode", or "reset".',
    };
  }

  return {
    ok: true,
    patch,
    summary: `Applied: ${matchedLabels.join(' + ')}`,
  };
}

/**
 * Evaluates whether live behavioral clicks warrant an automatic gentle layout shift.
 */
export function evaluateDominantAffinity(signals) {
  const entries = [
    { mode: 'data-focus', score: signals.data || 0 },
    { mode: 'swe-focus', score: signals.swe || 0 },
    { mode: 'essentials', score: signals.recruiter || 0 },
  ].sort((a, b) => b.score - a.score);

  if (entries[0].score >= 3 && entries[0].score - entries[1].score >= 1) {
    return entries[0].mode;
  }
  return null;
}
