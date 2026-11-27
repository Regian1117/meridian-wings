export function createDebriefIncidentScreen(uiRoot,state,planner,handlers){
return buildDebriefUi(uiRoot,state,planner,handlers);
}
import{MISSIONS}from '../missions/missionRegistry.js';
import{drawDebriefTelemetryChart}from '../progression/debriefTelemetryChart.js';
import{iconMarkup as ic}from './vectorIcons.js';
const ST5='<svg width=22 height=22 viewBox="0 0 24 24" fill="#fbbf24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.8-6.3 3.8 1.7-7-5.4-4.7 7.1-.6z"/></svg>';
function buildDebriefUi(uiR,st,pln,{onNextSortie,onOpenHangar,onRetry}){
const el=document.createElement('section');el.id='debriefScreen';el.style.display='none';uiR.appendChild(el);
const q=s=>el.querySelector(s),on=(n,e,f)=>n.addEventListener(e,f);
const stat=(v,l)=>`<div class="xb"><div class="sv">${v}</div><div class="lb">${l}</div></div>`;
function render(){
const d=st.debrief,cr=d.grade==='CRASH',ac=st.aircraft,idx=MISSIONS.findIndex(m=>m.id===st.mission.id);
const dy=17+Math.max(-9,Math.min(9,(d.alignOffsetM||0)*2));
const rw=`<svg width=114 height=34 style="margin-left:auto"><rect x=2 y=2 width=110 height=30 rx=4 fill="#0f172a" stroke="#94a3b8" stroke-width=1.5 /><path d="M7 9v16M11 9v16M15 9v16" stroke="#f8fafc" stroke-width=1.8 /><line x1=22 y1=17 x2=106 y2=17 stroke="#fde047" stroke-width=1.6 stroke-dasharray="6 4" /><circle cx=38 cy=${dy} r=7 fill="none" stroke="#10b981" stroke-width=1.8 /><circle cx=38 cy=${dy} r=3.2 fill="#fef08a" /></svg>`;
el.innerHTML=`<div id="debriefFolio"><div class="dh">SORTIE ${Math.max(1,idx+1)} COMPLETE · ${(st.mission.title||'HARBOR MEDEVAC').toUpperCase()}</div>`
+`<div class="dr ${cr?'crash':''}"><div class="st">${cr?ic('retry'):ST5.repeat(3)}</div><div class="dw">${cr?'CRASH':'GREASER!'}</div></div>`
+`<div class="dm"><div class="md ${cr?'crash':''}">${d.grade}</div><div><div class="mt">${cr?'STRUCTURAL ALERT':'GOLD MEDAL'}</div><div class="ms">SCORE ${d.score} PTS · ${cr?d.cause:'+$480 CREDITS'}</div></div>${rw}</div>`
+`<div class="ds">${stat(`${d.touchdownFpm} FPM`,'SINK RATE')}${stat(`${d.alignOffsetM} M`,'CENTERLINE')}${stat(`${d.fuelLeftPct}%`,'FUEL LEFT')}</div>`
+`<canvas id="debriefChartCanvas" width=440 height=94></canvas>`
+`<div class="dp">${cr?`${d.cause} · ${ac.airframe}% HULL`:`+$480 · BEST A+ · ${ac.airframe}% HULL`}</div>`
+`<div class="ct"><button id="btnNextSortie" class="bt bp">► NEXT SORTIE</button><button id="btnRetrySortie" class="bt">${ic('retry')}RETRY</button><button id="btnDebriefHangar" class="bt bc">${ic('wrench')}HANGAR</button></div></div>`;
drawDebriefTelemetryChart(q('#debriefChartCanvas'),st.telemetryHistory);
[['#btnNextSortie',onNextSortie],['#btnRetrySortie',onRetry],['#btnDebriefHangar',onOpenHangar]].forEach(([i,f])=>on(q(i),'click',f));
}
return{
setVisible(v){el.style.display=v?'block':'none';if(v)render();},
render,
};
}
