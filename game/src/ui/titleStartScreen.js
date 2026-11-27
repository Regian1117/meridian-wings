import{iconMarkup as ic}from './vectorIcons.js';

export function createTitleStartScreen(uiR,h){
const el=document.createElement('section');
el.id='titleCard';
el.className='p';
el.innerHTML='<h1>Meridian Wings: Archipelago Sorties</h1>'
+'<div class="gd"><b>FIRST SOLO GUIDE:</b> Climb &amp; Trim → Bank 25° Thru Gates → PAPI 2W2R Flare</div>'
+'<div class="keys"><b>W/S</b> Pitch · <b>A/D</b> Roll · <b>Q/E</b> Rudder · <b>Shift/Ctrl</b> Thr<br>'
+'<b>F</b> Flaps · <b>G</b> Gear · <b>C</b> Cockpit · <b>V</b> HUD · <b>H</b> Hangar · <b>M</b> Audio</div>'
+'<div class="actions">'
+`<button id="btnFlyNow" class="bt bp"><span class="ld"></span>${ic('plane')}FLY SORTIE</button>`
+`<button id="btnOpenHangar" class="bt bc">${ic('wrench')}HANGAR [H]</button></div>`;
uiR.appendChild(el);
const q=(s,f)=>el.querySelector(s).addEventListener('click',f);
q('#btnFlyNow',()=>h.onStartFlight());
q('#btnOpenHangar',()=>h.onOpenHangar());
function setVisible(v){
el.style.display=v?'block':'none';
}
function isVisible(){
return el.style.display!=='none';
}
return{setVisible,isVisible};
}
