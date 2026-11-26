const STORAGE_KEY = 'meridian_wings_logbook_v1';

export function createPilotLogbook(state) {
  function load() {
    try {
      if (typeof localStorage === 'undefined') return;
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        state.logbook = {
          sorties: Number(parsed.sorties) || 0,
          landings: Number(parsed.landings) || 0,
          bestScore: Number(parsed.bestScore) || 0,
          grades: parsed.grades && typeof parsed.grades === 'object' ? parsed.grades : {},
        };
      }
    } catch {
      // Ignore storage failures in sandboxed contexts
    }
  }

  function recordOutcome(missionId, debrief) {
    state.logbook.sorties++;
    if (debrief.grade !== 'CRASH') state.logbook.landings++;
    state.logbook.bestScore = Math.max(state.logbook.bestScore, debrief.score || 0);
    state.logbook.grades[missionId] = debrief.grade;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.logbook));
      }
    } catch {
      // Ignore storage errors
    }
  }

  return { load, recordOutcome };
}
