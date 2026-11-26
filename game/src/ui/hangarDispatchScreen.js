export function createHangarDispatchScreen(uiRoot, state, planner, deps) {
  return buildHangarUi(uiRoot, state, planner, deps);
}
import { MISSIONS } from '../missions/missionRegistry.js';
import { AIRFRAME_REFITS } from '../progression/airframeRefits.js';
import { FLEET_AIRCRAFT } from '../aircraft/aircraftCatalog.js';
import { iconMarkup as ic } from './vectorIcons.js';

function buildHangarUi(uiR, st, pln, { onLaunch }) {
  const el = document.createElement('section'); el.id = 'hangarScreen'; el.className = 'mw-panel'; el.style.display = 'none'; uiR.appendChild(el);
  const cd = (a, tg, t, d, on) => `<button class="mw-card ${on ? 'active' : ''}" ${a}><div class="tag">${tg}</div><div class="title">${t}</div><div class="desc">${d}</div></button>`;
  const mc = (a, tg, b, on) => `<button class="mw-mini-card ${on ? 'active' : ''}" ${a}><div class="tag">${tg}</div><b>${b}</b></button>`;
  const bind = (s, k, f) => el.querySelectorAll(s).forEach((b) => b.addEventListener('click', () => { f(b.dataset[k]); render(); }));
  function render() {
    const { metrics: mt } = pln.getSummary(), log = st.logbook, ld = st.loadout;
    el.innerHTML = `<div class="mw-hdr"><h2 style="margin:0;font-size:18px;">Meridian Hangar & Dispatch</h2><div class="mw-kpi-ribbon">6 SORTIES · 3 AIRCRAFT · $${log.credits} · ${log.stars}/${log.maxStars} STARS</div></div>`
      + `<div class="mw-hangar-grid"><div><div class="mw-section-label">${ic('compass')} SORTIE MISSION</div><div class="mw-mission-list">${MISSIONS.map((m) => cd(`data-mission="${m.id}"`, `${m.code} · ${m.timeOfDay.toUpperCase()}`, m.title, m.brief, ld.missionId === m.id)).join('')}</div>`
      + `<div class="mw-section-label" style="margin-top:5px;">${ic('plane')} AIRCRAFT FLEET</div><div class="mw-fleet-row">${FLEET_AIRCRAFT.map((a) => mc(`data-craft="${a.id}"`, a.code, a.name.replace(a.code + ' ', ''), ld.aircraftId === a.id)).join('')}</div></div>`
      + `<div><div class="mw-section-label">TIME & WEATHER</div><div class="mw-pill-row">${[['auto', 'Auto'], ['golden', 'Dusk'], ['twilight', 'Night'], ['squall', 'Squall']].map(([id, l]) => `<button class="mw-pill ${ld.timeMode === id ? 'active' : ''}" data-time="${id}">${l}</button>`).join('')}</div>`
      + `<div class="mw-slider-box"><div class="mw-section-label">${ic('fuel')} FUEL VS PAYLOAD</div><input id="fuelSlider" type="range" min="0.25" max="0.90" step="0.05" value="${ld.fuelRatio}"><div class="mw-metrics-row"><span>FUEL ${mt.fuelPct}% (${mt.rangeNm} NM)</span><span>CARGO ${mt.payloadKg} KG</span><span>CLIMB ${mt.climbFpm} FPM</span></div></div>`
      + `<div class="mw-section-label">${ic('wrench')} AIRFRAME REFIT</div><div style="display:grid;gap:5px;margin-bottom:7px;">${AIRFRAME_REFITS.map((r) => cd(`data-refit="${r.id}"`, r.badge, r.name, r.summary, ld.refitId === r.id)).join('')}</div>`
      + `<button id="btnLaunchSortie" class="mw-btn mw-btn-primary" style="width:100%;"><span class="mw-led"></span>${ic('plane')}FLY SORTIE</button></div></div>`;
    bind('[data-mission]', 'mission', pln.setMission); bind('[data-craft]', 'craft', pln.setAircraft);
    bind('[data-time]', 'time', pln.setTimeMode); bind('[data-refit]', 'refit', pln.setRefit);
    el.querySelector('#fuelSlider').addEventListener('input', (e) => { pln.setFuelRatio(e.target.value); render(); });
    el.querySelector('#btnLaunchSortie').addEventListener('click', onLaunch);
  }
  return {
    setVisible(v) { el.style.display = v ? 'grid' : 'none'; if (v) render(); },
    render,
  };
}
