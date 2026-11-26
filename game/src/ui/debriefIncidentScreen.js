export function createDebriefIncidentScreen(uiRoot,state,planner,handlers){
return buildDebriefUi(uiRoot,state,planner,handlers);
}
import{MISSIONS}from '../missions/missionRegistry.js';
import{AIRFRAME_REFITS}from '../progression/airframeRefits.js';
import{FLEET_AIRCRAFT}from '../aircraft/aircraftCatalog.js';
import{drawDebriefTelemetryChart}from '../progression/debriefTelemetryChart.js';
import{iconMarkup as ic}from './vectorIcons.js';
function buildDebriefUi(uiR,st,pln,{onNextSortie,onOpenHangar,onRetry}){
const el=document.createElement('section');el.id='debriefScreen';el.style.display='none';uiR.appendChild(el);
const stat=(l,v)=>`<div class="mw-stat-box"><div class="mw-stat-lbl">${l}</div><div class="mw-stat-val">${v}</div></div>`;
const mc=(a,tg,bd,on)=>`<button class="mw-mini-card ${on?'active':''}" ${a}><div class="tag">${tg}</div><b>${bd}</b></button>`;
const row=(cl,arr,fn)=>`<div class="mw-${cl}">${arr.map(fn).join('')}</div>`;
const q=s=>el.querySelector(s),FN=' Consolas,monospace';
function drawTopo(){
const cv=q('#campaignTopoCanvas');if(!cv)return;
const c=cv.getContext('2d'),W=cv.width,H=cv.height,sx=W/430,sy=H/264,PI2=Math.PI*2,bg=c.createLinearGradient(0,0,W,H);
const fs=x=>{c.fillStyle=x;},ss=(x,l=1)=>{c.strokeStyle=x;c.lineWidth=l;},bp=()=>c.beginPath(),elp=(x,y,rx,ry,r=0)=>{bp();c.ellipse(x*sx,y*sy,rx*sx,ry*sy,r,0,PI2);};
bg.addColorStop(0,'#071120');bg.addColorStop(.55,'#0d3654');bg.addColorStop(1,'#14536b');
fs(bg);c.fillRect(0,0,W,H);ss('#38bdf828');
[[155,105,112,72],[150,108,84,54],[325,175,46,32]].forEach(([x,y,rx,ry])=>{elp(x,y,rx,ry);c.stroke();});
[[155,108,74,48,'#2c5a38'],[130,96,36,24,'#426c40'],[325,175,28,18,'#2f633e'],[82,190,24,14,'#386a42']].forEach(([x,y,rx,ry,cl])=>{
fs(cl);elp(x,y,rx,ry,-.15);c.fill();ss('#d6be8a',1.2);c.stroke();
});
fs('#1e293b');c.fillRect(148*sx,120*sy,66*sx,4);fs('#f8fafc');c.font='bold 7.5px'+FN;c.fillText('RWY27',162*sx,114*sy);
ss('#fbbf24',1.6);bp();c.moveTo(118*sx,56*sy);c.bezierCurveTo(280*sx,44*sy,352*sx,88*sy,214*sx,124*sy);c.stroke();
ss('#ef4444d9',1.5);c.setLineDash([4,3]);bp();c.arc(415*sx,48*sy,150*sx,2.1,3.3);c.stroke();c.setLineDash([]);
[[122,92,1],[192,76,2],[274,104,3],[216,124,4],[325,175,5],[358,72,6]].forEach(([x,y,n])=>{
fs(n<=4?'#34d399':'#f59e0b');bp();c.arc(x*sx,y*sy,4.6,0,PI2);c.fill();
fs('#061224');c.font='bold 7px'+FN;c.textAlign='center';c.fillText(String(n),x*sx,y*sy+2.3);
});
}
function render(){
const d=st.debrief,cr=d.grade==='CRASH',{metrics:m}=pln.getSummary(),ld=st.loadout,lg=st.logbook,ac=st.aircraft;
const crft=ld.aircraftId==='albatross'?'MW-08 ALBATROSS':ld.aircraftId==='condor'?'MW-12 CONDOR':'MW-04 HERON';
el.innerHTML=`<div id="debriefBadge"><div style="font:900 10.5px var(--m);color:${cr?'#fca5a5':'#fde68a'}">${cr?'OFF-CENTER / HARD IMPACT':'RWY 27 · ON-CENTER ROLLOUT'} · ${d.alignOffsetM}M OFFSET</div>`
+`<div style="font:800 9.5px var(--m);color:#cbd5e1;margin-top:2px">${crft} · THRUST REV · STRUT ${ac.strutHealth>45?'OK':'DAMAGED'}</div></div>`
+`<div id="debriefFolio"><div class="mw-folio-hdr ${cr?'crash':''}"><span>GRADE ${d.grade} · ${d.score}/100</span><span class="mw-folio-pay">${cr?d.cause:'+$480 · ★★★'}</span></div>`
+`<div class="mw-debrief-stats">${stat('SINK',`${d.touchdownFpm} FPM`)}${stat('FLARE',`+${d.flareDeg}°`)}${stat('FRAME',`${ac.airframe}%`)}${stat('CREDITS',`$${lg.credits}`)}</div>`
+`<div class="mw-viz-row"><canvas id="debriefChartCanvas" width=204 height=72></canvas><canvas id="campaignTopoCanvas" width=204 height=72></canvas></div>`
+row('fleet-row',FLEET_AIRCRAFT,a=>mc(`data-craft="${a.id}"`,a.code,a.name.slice(6),ld.aircraftId===a.id))
+row('refit-row',AIRFRAME_REFITS,r=>mc(`data-refit="${r.id}"`,r.badge,r.name.split(' ')[0],ld.refitId===r.id))
+`<div class="mw-slider-box"><input id="debriefFuel" type="range" min=.25 max=.9 step=.05 value="${ld.fuelRatio}"><div class="mw-metrics-row"><span>FUEL ${m.fuelPct}% (${m.rangeNm} NM)</span><span>CARGO ${m.payloadKg} KG</span><span>STALL ${m.stallSpeedKt} KT</span></div></div>`
+row('sortie-grid',MISSIONS.slice(0,6),(x,i)=>mc(`data-mission="${x.id}"`,`${x.code} · ${i<4?'★★★':'NEXT TARGET'}`,x.title,ld.missionId===x.id))
+`<div class="mw-cta"><button id="btnNextSortie" class="mw-btn mw-btn-primary"><span class="mw-led"></span>${ic('plane')}FLY SORTIE</button><button id="btnRetrySortie" class="mw-btn">${ic('retry')}RETRY</button><button id="btnDebriefHangar" class="mw-btn mw-btn-cyan">${ic('wrench')}HANGAR</button></div></div>`;
drawDebriefTelemetryChart(q('#debriefChartCanvas'),st.telemetryHistory);drawTopo();
[['craft',pln.setAircraft],['mission',pln.setMission],['refit',pln.setRefit]].forEach(([k,f])=>el.querySelectorAll(`[data-${k}]`).forEach(b=>b.addEventListener('click',()=>{f(b.dataset[k]);render();})));
q('#debriefFuel').addEventListener('input',e=>{pln.setFuelRatio(e.target.value);render();});
[['#btnNextSortie',onNextSortie],['#btnRetrySortie',onRetry],['#btnDebriefHangar',onOpenHangar]].forEach(([id,f])=>q(id).addEventListener('click',f));
}
return{setVisible(v){el.style.display=v?'block':'none';if(v)render();},render};
}