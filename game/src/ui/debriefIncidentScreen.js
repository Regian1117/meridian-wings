export function createDebriefIncidentScreen(uiRoot, state, planner, handlers) {
  return buildDebriefUi(uiRoot, state, planner, handlers);
}
import { MISSIONS } from '../missions/missionRegistry.js';
import { AIRFRAME_REFITS } from '../progression/airframeRefits.js';
import { FLEET_AIRCRAFT } from '../aircraft/aircraftCatalog.js';
import { drawDebriefTelemetryChart } from '../progression/debriefTelemetryChart.js';
import { iconMarkup as ic } from './vectorIcons.js';

function buildDebriefUi(uiR, st, pln, { onNextSortie, onOpenHangar, onRetry }) {
  const el = document.createElement('section'); el.id = 'debriefScreen'; el.className = 'mw-panel'; el.style.display = 'none'; uiR.appendChild(el);
  const stat = (l, v) => `<div class="mw-stat-box"><div class="mw-stat-lbl">${l}</div><div class="mw-stat-val">${v}</div></div>`;
  const mc = (a, tg, bd, on) => `<button class="mw-mini-card ${on ? 'active' : ''}" ${a}><div class="tag">${tg}</div><b>${bd}</b></button>`;
  const sec = (i, lb, cl, html) => `<div class="mw-section-label">${ic(i)} ${lb}</div><div class="${cl}">${html}</div>`;
  const bind = (s, k, f) => el.querySelectorAll(s).forEach((b) => b.addEventListener('click', () => { f(b.dataset[k]); render(); }));
  function render() {
    const d = st.debrief, cr = d.grade === 'CRASH', { metrics: m } = pln.getSummary(), ld = st.loadout;
    el.innerHTML = `<div class="mw-grade-row"><div><h2 style="margin:0;font-size:17px;">MERIDIAN FLIGHT LOG · $${st.logbook.credits}</h2>`
      + `<div style="font-size:11px;color:${cr ? '#fca5a5' : '#34d399'};font-weight:800;">${d.cause}</div></div>`
      + `<div class="mw-grade-badge ${cr ? 'crash' : ''}">GRADE ${d.grade}</div></div>`
      + `<div class="mw-debrief-stats">${stat('V/S FPM', d.touchdownFpm)}${stat('FLARE', '+' + d.flareDeg + '°')}${stat('FRAME', st.aircraft.airframe + '%')}${stat('FUEL', d.fuelLeftPct + '%')}</div>`
      + `<canvas id="debriefChartCanvas" width="450" height="68"></canvas>`
      + sec('plane', 'FLEET', 'mw-fleet-row', FLEET_AIRCRAFT.map((a) => mc(`data-craft="${a.id}"`, a.code, a.name.replace(a.code + ' ', ''), ld.aircraftId === a.id)).join(''))
      + sec('compass', 'SELECT SORTIE', 'mw-mini-grid', MISSIONS.slice(0, 4).map((x, i) => mc(`data-mission="${x.id}"`, `${x.timeOfDay.toUpperCase()} · ${ic('star')} ${3 - (i % 2)}/3`, x.title, ld.missionId === x.id)).join(''))
      + sec('wrench', 'REFITS', 'mw-refit-row', AIRFRAME_REFITS.map((r) => mc(`data-refit="${r.id}"`, r.badge, r.name.split(' ')[0], ld.refitId === r.id)).join(''))
      + `<div class="mw-slider-box"><input id="debriefFuel" type="range" min="0.25" max="0.90" step="0.05" value="${ld.fuelRatio}"><div class="mw-metrics-row"><span>FUEL ${m.fuelPct}% (${m.rangeNm} NM)</span><span>CARGO ${m.payloadKg} KG</span><span>STALL ${m.stallSpeedKt} KT</span></div></div>`
      + `<div style="display:flex;gap:7px;"><button id="btnNextSortie" class="mw-btn mw-btn-primary" style="flex:1;"><span class="mw-led"></span>${ic('plane')}FLY SORTIE</button><button id="btnRetrySortie" class="mw-btn">${ic('retry')}RETRY</button><button id="btnDebriefHangar" class="mw-btn mw-btn-cyan">${ic('wrench')}HANGAR</button></div>`;
    drawDebriefTelemetryChart(el.querySelector('#debriefChartCanvas'), st.telemetryHistory);
    bind('[data-craft]', 'craft', pln.setAircraft); bind('[data-mission]', 'mission', pln.setMission); bind('[data-refit]', 'refit', pln.setRefit);
    el.querySelector('#debriefFuel').addEventListener('input', (e) => { pln.setFuelRatio(e.target.value); render(); });
    el.querySelector('#btnNextSortie').addEventListener('click', onNextSortie);
    el.querySelector('#btnRetrySortie').addEventListener('click', onRetry);
    el.querySelector('#btnDebriefHangar').addEventListener('click', onOpenHangar);
  }
  return { setVisible(v) { el.style.display = v ? 'flex' : 'none'; if (v) render(); }, render };
}
