import { ACTS, SECTIONS, DPDP_PENALTY_SCHEDULE, DISCLAIMER } from './data/statutes.js';

function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9()/-]+/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 0);
}

export function searchStatutoryCode({ query, act, limit = 5 } = {}) {
  if (typeof query !== 'string' || query.trim().length === 0) {
    throw new Error('query must be a non-empty string');
  }

  const maxResults = Math.max(1, Math.min(20, Number.isInteger(limit) ? limit : 5));
  const qLower = query.trim().toLowerCase();
  const tokens = tokenize(query);
  const actFilter = typeof act === 'string' && act.trim().length > 0 ? act.trim().toUpperCase() : null;

  const candidates = actFilter
    ? SECTIONS.filter((s) => s.act === actFilter)
    : SECTIONS;

  const scored = [];
  for (const entry of candidates) {
    let score = 0;
    const sectionLower = entry.section.toLowerCase();
    const titleLower = entry.title.toLowerCase();
    const summaryLower = entry.summary.toLowerCase();
    const tagsLower = entry.tags.map((t) => t.toLowerCase());
    const categoryLower = entry.category.toLowerCase();

    if (sectionLower === qLower || `section ${sectionLower}` === qLower || `sec ${sectionLower}` === qLower) {
      score += 20;
    }
    if (titleLower.includes(qLower)) {
      score += 8;
    }
    if (summaryLower.includes(qLower)) {
      score += 4;
    }

    for (const token of tokens) {
      if (token === 'section' || token === 'sec' || token === 'act' || token === 'the' || token === 'of') {
        continue;
      }
      if (sectionLower === token) score += 12;
      else if (sectionLower.includes(token)) score += 6;
      if (titleLower.includes(token)) score += 5;
      if (tagsLower.some((tag) => tag.includes(token))) score += 4;
      if (categoryLower.includes(token)) score += 3;
      if (summaryLower.includes(token)) score += 2;
      if (entry.act.toLowerCase().includes(token)) score += 2;
    }

    if (score > 0) {
      scored.push({ score, entry });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.entry.act.localeCompare(b.entry.act) || a.entry.section.localeCompare(b.entry.section));

  return {
    query: query.trim(),
    actFilter,
    totalMatches: scored.length,
    results: scored.slice(0, maxResults).map((item) => ({
      score: item.score,
      ...item.entry
    })),
    disclaimer: DISCLAIMER
  };
}

export function getStatuteSection({ act, section } = {}) {
  if (typeof act !== 'string' || act.trim().length === 0) {
    throw new Error('act is required (DPDP-2023, IT-2000, or MSMED-2006)');
  }
  if (typeof section !== 'string' || section.trim().length === 0) {
    throw new Error('section is required (for example "8(5)", "43A", or "15")');
  }

  const normAct = act.trim().toUpperCase();
  const normSec = section.trim().toLowerCase().replace(/^(section|sec\.?)\s+/, '');
  const found = SECTIONS.find(
    (s) => s.act === normAct && s.section.toLowerCase() === normSec
  );

  if (!found) {
    return null;
  }

  return {
    ...found,
    disclaimer: DISCLAIMER
  };
}

export function listStatutes() {
  return {
    acts: ACTS.map((act) => ({
      ...act,
      sectionCount: SECTIONS.filter((s) => s.act === act.id).length
    })),
    totalSections: SECTIONS.length,
    disclaimer: DISCLAIMER
  };
}

export function getDpdpPenaltySchedule() {
  return {
    act: 'DPDP-2023',
    reference: 'Schedule (read with Section 33(1))',
    entries: DPDP_PENALTY_SCHEDULE,
    disclaimer: DISCLAIMER
  };
}
