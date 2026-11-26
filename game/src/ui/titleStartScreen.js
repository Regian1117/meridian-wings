export function createTitleStartScreen(uiRoot, handlers) {
  const card = document.createElement('section');
  card.id = 'titleCard';
  card.className = 'mw-panel';
  card.innerHTML = `
    <div class="sub">MERIDIAN KESTREL T-4 · ARCHIPELAGO OPS</div>
    <h1>Meridian Wings: Archipelago Sorties</h1>
    <div class="keys">
      <b>W/S</b> Pitch · <b>A/D</b> Roll · <b>Q/E</b> Rudder · <b>Shift/Ctrl</b> Throttle<br>
      <b>F</b> Flaps · <b>G</b> Gear · <b>C</b> 3D Cockpit · <b>H</b> Hangar · <b>M</b> Audio
    </div>
    <div class="actions">
      <button id="btnFlyNow" class="mw-btn mw-btn-primary">FLY SORTIE →</button>
      <button id="btnOpenHangar" class="mw-btn mw-btn-cyan">HANGAR [H]</button>
    </div>
  `;

  uiRoot.appendChild(card);
  card.querySelector('#btnFlyNow').addEventListener('click', () => handlers.onStartFlight());
  card.querySelector('#btnOpenHangar').addEventListener('click', () => handlers.onOpenHangar());

  function setVisible(visible) {
    card.style.display = visible ? 'block' : 'none';
  }

  function isVisible() {
    return card.style.display !== 'none';
  }

  return { setVisible, isVisible };
}
