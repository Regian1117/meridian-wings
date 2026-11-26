export function createHangarDispatchScreen(uiRoot,state,planner,deps){
return buildHangarUi(uiRoot,state,planner,deps);
}
import{MISSIONS}from '../missions/missionRegistry.js';
import{AIRFRAME_REFITS}from '../progression/airframeRefits.js';
import{FLEET_AIRCRAFT}from '../aircraft/aircraftCatalog.js';
import{iconMarkup as ic}from './vectorIcons.js';
function buildHangarUi(uiR,st,pln,{onLaunch}){
const el=document.createElement('section');el.id='hangarScreen';el.className='mw-panel';el.style.display='none';uiR.appendChild(el);
const cd=(a,tg,t,d,on)=>`<button class="mw-card ${on?'active':''}" ${a}><div class="tag">${tg}</div><div class="title">${t}</div><div class="desc">${d}</div></button>`;
const mc=(a,tg,b,on)=>`<button class="mw-mini-card ${on?'active':''}" ${a}><div class="tag">${tg}</div><b>${b}</b></button>`;
const mp=(a,f)=>a.map(f).join(''),lbl=(i,t,s='')=>`<div class="mw-section-label" ${s}>${ic(i)}${t}</div>`;
const bind=(s,k,f)=>el.querySelectorAll(s).forEach(b=>b.addEventListener('click',()=>{f(b.dataset[k]);render();}));
function render(){
const{metrics:mt}=pln.getSummary(),log=st.logbook,ld=st.loadout;
el.innerHTML=`<div class="mw-hdr"><h2 style="margin:0;font-size:18px;">Meridian Hangar & Dispatch</h2><div class="mw-kpi-ribbon">6 SORTIES · 3 AIRCRAFT · $${log.credits} · ${log.stars}/${log.maxStars} STARS</div></div>`
+`<div class="mw-hangar-grid"><div>${lbl('compass',' SORTIE MISSION')}<div class="mw-mission-list">${mp(MISSIONS,m=>cd(`data-mission="${m.id}"`,`${m.code}· ${m.timeOfDay.toUpperCase()}`,m.title,m.brief,ld.missionId===m.id))}</div>`
+`${lbl('plane',' AIRCRAFT FLEET','style="margin-top:5px"')}<div class="mw-fleet-row">${mp(FLEET_AIRCRAFT,a=>mc(`data-craft="${a.id}"`,a.code,a.name.slice(6),ld.aircraftId===a.id))}</div></div>`
+`<div><div class="mw-section-label">TIME & WEATHER</div><div class="mw-pill-row">${mp([['auto','Auto'],['golden','Dusk'],['twilight','Night'],['squall','Squall']],([id,l])=>`<button class="mw-pill ${ld.timeMode===id?'active':''}" data-time="${id}">${l}</button>`)}</div>`
+`<div class="mw-slider-box">${lbl('fuel',' FUEL VS PAYLOAD')}<input id="fuelSlider" type="range" min=.25 max=.9 step=.05 value="${ld.fuelRatio}"><div class="mw-metrics-row"><span>FUEL ${mt.fuelPct}% (${mt.rangeNm} NM)</span><span>CARGO ${mt.payloadKg} KG</span><span>CLIMB ${mt.climbFpm} FPM</span></div></div>`
+`${lbl('wrench',' AIRFRAME REFIT')}<div style="display:grid;gap:5px;margin-bottom:7px;">${mp(AIRFRAME_REFITS,r=>cd(`data-refit="${r.id}"`,r.badge,r.name,r.summary,ld.refitId===r.id))}</div>`
+`<button id="btnLaunchSortie" class="mw-btn mw-btn-primary" style="width:100%"><span class="mw-led"></span>${ic('plane')}FLY SORTIE</button></div></div>`;
bind('[data-mission]','mission',pln.setMission);bind('[data-craft]','craft',pln.setAircraft);
bind('[data-time]','time',pln.setTimeMode);bind('[data-refit]','refit',pln.setRefit);
el.querySelector('#fuelSlider').addEventListener('input',(e)=>{pln.setFuelRatio(e.target.value);render();});
el.querySelector('#btnLaunchSortie').addEventListener('click',onLaunch);
}
return{
setVisible(v){el.style.display=v?'grid':'none';if(v)render();},
render,
};
}