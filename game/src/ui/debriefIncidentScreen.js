import{MISSIONS as M}from '../missions/missionRegistry.js';
import{drawDebriefTelemetryChart as dC}from '../progression/debriefTelemetryChart.js';
import{iconMarkup as ic}from './vectorIcons.js';
export function createDebriefIncidentScreen(u,st,pln,{onNextSortie:nx,onOpenHangar:hg,onRetry:rt}){
const el=document.createElement('section'),q=s=>el.querySelector(s),on=(n,e,f)=>n.addEventListener(e,f),dv=(k,h)=>`<div class=${k}>${h}</div>`,lg=()=>st.progression||st.logbook,trn=(cost,ok,fn)=>{const g=lg();if((g?.credits||0)<cost||!ok(st.aircraft))return;g.credits-=cost;fn(st.aircraft);render();},doRep=()=>trn(90,a=>a.airframe<100,a=>{a.airframe=a.engineHealth=a.wingHealth=a.flapHealth=a.strutHealth=100;}),doRef=()=>trn(40,a=>a.fuel<a.maxFuel,a=>{a.fuel=a.maxFuel;st.debrief.fuelLeftPct=100;}),doRft=()=>trn(180,a=>!a.stormPropRefit,a=>{st.loadout.refitId='climber';a.stormPropRefit=!0;});
el.id='debriefScreen';el.style.display='none';u.appendChild(el);
addEventListener('keydown',e=>{if(el.style.display!='none')({KeyR:doRep,KeyF:doRef,KeyU:doRft})[e.code]?.();});
function render(){
const d=st.debrief,cr=d.grade=='CRASH',ac=st.aircraft,idx=M.findIndex(m=>m.id==st.mission.id),g=lg()||{},stat=(v,l)=>dv('xb',dv('sv',v)+dv('lb',l)),tc=(id,cl,t,pr)=>`<button id=${id} class="tp ${cl}"><span>${t}</span><strong>${pr}</strong></button>`;
el.innerHTML=`<div id=debriefFolio><div class=dh><div class=gb>${d.grade}</div><div class=dhm><div>SORTIE ${Math.max(1,idx+1)} COMPLETE · ${(st.mission.title||'BEACON SHOAL').toUpperCase()}</div><div class=dt>${cr?'*** CRASH':'*** GREASER!'} · ${d.score.toLocaleString()}<span>${cr?'$0':'+$480'}</span></div></div></div>`
+dv('ds',stat(`${d.touchdownFpm} FPM`,'SINK RATE')+stat(`${d.alignOffsetM} M CTR`,'CENTERLINE')+stat(`${d.fuelLeftPct}% FUEL`,'RANGE 24NM'))
+dv('dbc',dv('sl2','FLIGHT RECORDER · WHAT HAPPENED')+`<canvas id=debriefChartCanvas width=540 height=148></canvas>`+dv('dlog',`<p class=ok>${cr?`<span class=am>[!!] ${d.cause}</span>`:`[OK] RULE KEPT ${(ac.peakG||1.1).toFixed(1)}G · 0 BOUNCES · STREAK x4`}</p>`))
+dv('dbc',dv('dl1',`SEASON 1 LOGBOOK · ${g.stars??14}/18 MEDALS · $${(g.credits??4250).toLocaleString()}`)+dv('dl2','LAND +1,800 · GATES +1,120 · SPEED +480 · FUEL +356')+dv('dpw',tc('btnRepair','tc1','[R] REPAIR','-$90')+tc('btnRefuel','tc2','[F] REFUEL','-$40')+tc('btnRefit','tc3','[U] REFIT','-$180')))
+dv('ct',`<button id=btnNextSortie class="bt bp">► NEXT SORTIE</button><button id=btnRetrySortie class=bt>${ic('retry')}RETRY</button><button id=btnDebriefHangar class="bt eb">${ic('wrench')}TURNAROUND</button></div>`);
dC(q('#debriefChartCanvas'),st.telemetryHistory,ac.peakG||1.1);
[['#btnNextSortie',nx],['#btnRetrySortie',rt],['#btnDebriefHangar',hg],['#btnRepair',doRep],['#btnRefuel',doRef],['#btnRefit',doRft]].map(([i,f])=>on(q(i),'click',f));
}
return{setVisible(v){el.style.display=v?'block':'none';if(v)render();},render};
}