const KEY = 'meridian_wings_logbook_v1';

export function createPilotLogbook(st) {
  function load() {
    try {
      if (typeof localStorage === 'undefined') return;
      const raw = localStorage.getItem(KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (p && typeof p === 'object') {
        st.logbook = {
          sorties: Number(p.sorties) || 0,
          landings: Number(p.landings) || 0,
          bestScore: Number(p.bestScore) || 0,
          grades: p.grades && typeof p.grades === 'object' ? p.grades : {},
        };
      }
    } catch {}
  }
  function recordOutcome(id, deb) {
    st.logbook.sorties++;
    if (deb.grade !== 'CRASH') st.logbook.landings++;
    st.logbook.bestScore = Math.max(st.logbook.bestScore, deb.score || 0);
    st.logbook.grades[id] = deb.grade;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(KEY, JSON.stringify(st.logbook));
      }
    } catch {}
  }
  return { load, recordOutcome };
}
