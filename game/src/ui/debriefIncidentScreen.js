export function createDebriefIncidentScreen(uiRoot, state, handlers) {
  return buildDebriefUi(uiRoot, state, handlers);
}
import { drawDebriefTelemetryChart } from '../progression/debriefTelemetryChart.js';

function buildDebriefUi(uiRoot, state, { onNextSortie, onOpenHangar, onRetry }) {
  const el = document.createElement('section');
  el.id = 'debriefScreen';
  el.className = 'mw-panel';
  el.style.display = 'none';
  uiRoot.appendChild(el);

  function render() {
    const d = state.debrief;
    const isCrash = d.grade === 'CRASH';
    el.innerHTML = `
      <div class="mw-grade-row">
        <div>
          <div class="mw-section-label">${state.mission.title.toUpperCase()}</div>
          <h2 style="margin:0;font-size:21px;">${isCrash ? 'Flight Incident Debrief' : 'Sortie Landing Debrief'}</h2>
          <div style="font-size:12px;color:${isCrash ? '#fca5a5' : '#34d399'};font-weight:700;margin-top:3px;">${d.cause}</div>
        </div>
        <div class="mw-grade-badge ${isCrash ? 'crash' : ''}">${d.grade}</div>
      </div>
      <div class="mw-debrief-stats">
        <div class="mw-stat-box">
          <div class="mw-stat-lbl">TOUCHDOWN V/S</div>
          <div class="mw-stat-val">${d.touchdownFpm} FPM</div>
          <div class="mw-stat-sub">FLARE ${d.flareDeg >= 0 ? '+' : ''}${d.flareDeg}° · ALIGN ${d.alignOffsetM}M</div>
        </div>
        <div class="mw-stat-box">
          <div class="mw-stat-lbl">AIRFRAME</div>
          <div class="mw-stat-val">${state.aircraft.airframe}%</div>
          <div class="mw-stat-sub">${d.airframeDelta < 0 ? `${d.airframeDelta}% STRUT` : 'ZERO DAMAGE'}</div>
        </div>
        <div class="mw-stat-box">
          <div class="mw-stat-lbl">FUEL LEFT</div>
          <div class="mw-stat-val">${d.fuelLeftPct}%</div>
          <div class="mw-stat-sub">GATES ${state.mission.passedRings}/${state.mission.totalRings}</div>
        </div>
        <div class="mw-stat-box">
          <div class="mw-stat-lbl">SORTIE SCORE</div>
          <div class="mw-stat-val">${d.score}</div>
          <div class="mw-stat-sub">RWY 27 VERIFIED</div>
        </div>
      </div>
      <canvas id="debriefChartCanvas" width="450" height="126"></canvas>
      <div style="display:flex;gap:10px;">
        <button id="btnNextSortie" class="mw-btn mw-btn-primary" style="flex:1;">NEXT SORTIE →</button>
        <button id="btnRetrySortie" class="mw-btn">RETRY</button>
        <button id="btnDebriefHangar" class="mw-btn mw-btn-cyan">HANGAR</button>
      </div>
    `;
    drawDebriefTelemetryChart(el.querySelector('#debriefChartCanvas'), state.telemetryHistory);
    el.querySelector('#btnNextSortie').addEventListener('click', () => onNextSortie());
    el.querySelector('#btnRetrySortie').addEventListener('click', () => onRetry());
    el.querySelector('#btnDebriefHangar').addEventListener('click', () => onOpenHangar());
  }

  return {
    setVisible(visible) {
      el.style.display = visible ? 'grid' : 'none';
      if (visible) render();
    },
    render,
  };
}
