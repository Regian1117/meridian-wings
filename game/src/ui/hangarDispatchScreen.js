export function createHangarDispatchScreen(uiRoot, state, planner, deps) {
  return buildHangarUi(uiRoot, state, planner, deps);
}
import { MISSIONS } from '../missions/missionRegistry.js';
import { AIRFRAME_REFITS } from '../progression/airframeRefits.js';
import { iconMarkup } from './vectorIcons.js';

function buildHangarUi(uiRoot, state, planner, { onLaunch }) {
  const el = document.createElement('section');
  el.id = 'hangarScreen';
  el.className = 'mw-panel';
  el.style.display = 'none';
  uiRoot.appendChild(el);

  function render() {
    const { metrics } = planner.getSummary();
    const log = state.logbook;
    el.innerHTML = `
      <div class="mw-hdr">
        <div>
          <div class="mw-section-label">${iconMarkup('plane')} MERIDIAN KESTREL T-4 · SORTIE DISPATCH</div>
          <h2 style="margin:0;font-size:22px;">Hangar & Loadout Planner</h2>
        </div>
        <div class="mw-kpi-ribbon">6 SORTIES · 3 REFITS · ${log.landings} LANDINGS · BEST ${log.bestScore}</div>
      </div>
      <div class="mw-hangar-grid">
        <div>
          <div class="mw-section-label">SELECT SORTIE MISSION</div>
          <div class="mw-mission-list">
            ${MISSIONS.map((m) => `
              <button class="mw-card ${state.loadout.missionId === m.id ? 'active' : ''}" data-mission="${m.id}">
                <div class="tag">${m.code} · ${m.timeOfDay.toUpperCase()}</div>
                <div class="title">${m.title}</div>
                <div class="desc">${m.brief}</div>
              </button>
            `).join('')}
          </div>
        </div>
        <div>
          <div class="mw-section-label">TIME & WEATHER PRESET</div>
          <div class="mw-pill-row">
            ${[['auto', 'Mission Auto'], ['golden', 'Golden Hour'], ['twilight', 'Night City'], ['squall', 'Squall']].map(([id, lbl]) => `
              <button class="mw-pill ${state.loadout.timeMode === id ? 'active' : ''}" data-time="${id}">${lbl}</button>
            `).join('')}
          </div>
          <div class="mw-slider-box">
            <div class="mw-section-label">${iconMarkup('fuel')} FUEL VS PAYLOAD TRADEOFF</div>
            <input id="fuelSlider" type="range" min="0.25" max="0.90" step="0.05" value="${state.loadout.fuelRatio}">
            <div class="mw-metrics-row">
              <span>FUEL ${metrics.fuelPct}% (${metrics.rangeNm} NM)</span>
              <span>CARGO ${metrics.payloadKg} KG (+${metrics.cargoBonusPct}%)</span>
              <span>CLIMB ${metrics.climbFpm} FPM</span>
            </div>
          </div>
          <div class="mw-section-label">${iconMarkup('wrench')} AIRFRAME REFIT (PICK 1)</div>
          <div style="display:grid;gap:6px;margin-bottom:8px;">
            ${AIRFRAME_REFITS.map((r) => `
              <button class="mw-card ${state.loadout.refitId === r.id ? 'active' : ''}" data-refit="${r.id}">
                <div class="tag">${r.badge}</div>
                <div class="title">${r.name}</div>
                <div class="desc">${r.summary}</div>
              </button>
            `).join('')}
          </div>
          <button id="btnLaunchSortie" class="mw-btn mw-btn-primary" style="width:100%;font-size:14px;padding:9px 14px;">FLY SORTIE →</button>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-mission]').forEach((b) => b.addEventListener('click', () => {
      planner.setMission(b.dataset.mission);
      render();
    }));
    el.querySelectorAll('[data-time]').forEach((b) => b.addEventListener('click', () => {
      planner.setTimeMode(b.dataset.time);
      render();
    }));
    el.querySelectorAll('[data-refit]').forEach((b) => b.addEventListener('click', () => {
      planner.setRefit(b.dataset.refit);
      render();
    }));
    el.querySelector('#fuelSlider').addEventListener('input', (e) => {
      planner.setFuelRatio(e.target.value);
      render();
    });
    el.querySelector('#btnLaunchSortie').addEventListener('click', () => onLaunch());
  }

  return {
    setVisible(visible) {
      el.style.display = visible ? 'grid' : 'none';
      if (visible) render();
    },
    render,
  };
}
