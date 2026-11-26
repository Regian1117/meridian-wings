import { iconMarkup as ic } from './vectorIcons.js';

export function createTitleStartScreen(uiR, h) {
  const el = document.createElement('section');
  el.id = 'titleCard';
  el.className = 'mw-panel';
  el.innerHTML =
    '<h1>Meridian Wings: Archipelago Sorties</h1>'
    + '<div class="keys"><b>W/S</b> Pitch · <b>A/D</b> Roll · <b>Q/E</b> Rudder · <b>Shift/Ctrl</b> Throttle<br>'
    + '<b>F</b> Flaps · <b>G</b> Gear · <b>C</b> 3D Cockpit · <b>H</b> Hangar · <b>M</b> Audio</div>'
    + '<div class="actions">'
    + `<button id="btnFlyNow" class="mw-btn mw-btn-primary"><span class="mw-led"></span>${ic('plane')}FLY SORTIE</button>`
    + `<button id="btnOpenHangar" class="mw-btn mw-btn-cyan">${ic('wrench')}HANGAR [H]</button>`
    + '</div>';
  uiR.appendChild(el);
  el.querySelector('#btnFlyNow').addEventListener('click', () => h.onStartFlight());
  el.querySelector('#btnOpenHangar').addEventListener('click', () => h.onOpenHangar());
  function setVisible(v) {
    el.style.display = v ? 'block' : 'none';
  }
  function isVisible() {
    return el.style.display !== 'none';
  }
  return {
    setVisible,
    isVisible,
  };
}
