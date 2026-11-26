export function createDebriefIncidentScreen(uiRoot,state,planner,handlers){
return buildDebriefUi(uiRoot,state,planner,handlers);
}
import{MISSIONS}from '../missions/missionRegistry.js';
import{AIRFRAME_REFITS}from '../progression/airframeRefits.js';
import{FLEET_AIRCRAFT}from '../aircraft/aircraftCatalog.js';
import{drawDebriefTelemetryChart}from '../progression/debriefTelemetryChart.js';
import{iconMarkup as ic}from './vectorIcons.js';
function buildDebriefUi(uiR,st,pln,{onNextSortie,onOpenHangar,onRetry}){
const el=document.createElement('section');el.id='debriefScreen';el.className='mw-panel';el.style.display='none';uiR.appendChild(el);
const stat=(l,v)=>`<div class="mw-stat-box"><div class="mw-stat-lbl">${l}</div><div class="mw-stat-val">${v}</div></div>`;
const mc=(a,tg,bd,on)=>`<button class="mw-mini-card ${on?'active':''}" ${a}><div class="tag">${tg}</div><b>${bd}</b></button>`;
const sec=(i,lb,cl,html)=>`<div class="mw-section-label">${ic(i)} ${lb}</div><div class="${cl}">${html}</div>`;
const bind=(s,k,f)=>el.querySelectorAll(s).forEach((b)=>b.addEventListener('click',()=>{f(b.dataset[k]);render();}));
const clk=(id,f)=>el.querySelector(id).addEventListener('click',f);
function drawTopo(){
const cv=el.querySelector('#campaignTopoCanvas');if(!cv)return;
const c=cv.getContext('2d'),W=cv.width,H=cv.height,sx=W/430,sy=H/264,PI2=Math.PI*2,bg=c.createLinearGradient(0,0,W,H);
const elp=(x,y,rx,ry,r=0)=>{c.beginPath();c.ellipse(x*sx,y*sy,rx*sx,ry*sy,r,0,PI2);};
bg.addColorStop(0,'#08253d');bg.addColorStop(.6,'#0c3b59');bg.addColorStop(1,'#145d72');
c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle='rgba(56,189,248,.16)';c.lineWidth=1;
[[155,105,112,72],[150,108,84,54],[145,110,56,36],[325,175,46,32]].forEach(([x,y,rx,ry])=>{elp(x,y,rx,ry);c.stroke();});
[[155,108,74,48,'#2c5a38'],[130,96,36,24,'#4a7043'],[325,175,28,18,'#2f633e'],[82,190,24,14,'#386a42']].forEach(([x,y,rx,ry,cl])=>{
c.fillStyle=cl;elp(x,y,rx,ry,-.15);c.fill();c.strokeStyle='#d6be8a';c.lineWidth=1.2;c.stroke();
});
c.fillStyle='#1e293b';c.fillRect(148*sx,120*sy,66*sx,4);c.fillStyle='#f8fafc';c.font='bold 7.5px Consolas,monospace';c.fillText('RWY27',166*sx,114*sy);
c.strokeStyle='#fbbf24';c.lineWidth=1.5;c.beginPath();c.moveTo(118*sx,56*sy);c.bezierCurveTo(280*sx,44*sy,352*sx,88*sy,214*sx,124*sy);c.stroke();
c.strokeStyle='rgba(239,68,68,.82)';c.lineWidth=1.6;c.setLineDash([4,3]);c.beginPath();c.arc(415*sx,48*sy,150*sx,2.1,3.3);c.stroke();c.setLineDash([]);
[[122,92,1],[192,76,2],[274,104,3],[216,124,4],[325,175,5],[358,72,6]].forEach(([x,y,n])=>{
c.fillStyle=n<=4?'#34d399':'#f59e0b';c.beginPath();c.arc(x*sx,y*sy,4.2,0,PI2);c.fill();
c.fillStyle='#061224';c.font='bold 6.5px Consolas,monospace';c.textAlign='center';c.fillText(String(n),x*sx,y*sy+2.2);
});
}
function render(){
const d=st.debrief,cr=d.grade==='CRASH',{metrics:m}=pln.getSummary(),ld=st.loadout,lg=st.logbook;
el.innerHTML=`<div class="mw-grade-row"><div><h2 style="margin:0;font-size:16px;">MERIDIAN LOG · $${lg.credits} · ★ ${lg.stars}/${lg.maxStars}</h2>`
+`<div style="font-size:10.5px;color:${cr?'#fca5a5':'#34d399'};font-weight:800;">${d.cause}</div></div>`
+`<div class="mw-grade-badge ${cr?'crash':''}">GRADE ${d.grade} · ${d.score}</div></div>`
+`<div class="mw-debrief-stats">${stat('V/S FPM',d.touchdownFpm)}${stat('FLARE','+'+d.flareDeg+'°')}${stat('FRAME',st.aircraft.airframe+'%')}${stat('FUEL',d.fuelLeftPct+'%')}</div>`
+`<div class="mw-viz-row"><canvas id="debriefChartCanvas" width="245" height="60"></canvas><canvas id="campaignTopoCanvas" width="210" height="60"></canvas></div>`
+sec('plane','FLEET','mw-fleet-row',FLEET_AIRCRAFT.map((a)=>mc(`data-craft="${a.id}"`,a.code,a.name.replace(a.code+' ',''),ld.aircraftId===a.id)).join(''))
+sec('compass','SELECT SORTIE (6)','mw-mini-grid',MISSIONS.slice(0,6).map((x)=>mc(`data-mission="${x.id}"`,`${x.code} · ${x.timeOfDay.toUpperCase()}`,x.title,ld.missionId===x.id)).join(''))
+sec('wrench','REFITS','mw-refit-row',AIRFRAME_REFITS.map((r)=>mc(`data-refit="${r.id}"`,r.badge,r.name.split(' ')[0],ld.refitId===r.id)).join(''))
+`<div class="mw-slider-box"><input id="debriefFuel" type="range" min="0.25" max="0.90" step="0.05" value="${ld.fuelRatio}"><div class="mw-metrics-row"><span>FUEL ${m.fuelPct}% (${m.rangeNm} NM)</span><span>CARGO ${m.payloadKg} KG</span><span>STALL ${m.stallSpeedKt} KT</span></div></div>`
+`<div style="display:flex;gap:7px;"><button id="btnNextSortie" class="mw-btn mw-btn-primary" style="flex:1;"><span class="mw-led"></span>${ic('plane')}FLY SORTIE</button><button id="btnRetrySortie" class="mw-btn">${ic('retry')}RETRY</button><button id="btnDebriefHangar" class="mw-btn mw-btn-cyan">${ic('wrench')}HANGAR</button></div>`;
drawDebriefTelemetryChart(el.querySelector('#debriefChartCanvas'),st.telemetryHistory);drawTopo();
bind('[data-craft]','craft',pln.setAircraft);bind('[data-mission]','mission',pln.setMission);bind('[data-refit]','refit',pln.setRefit);
el.querySelector('#debriefFuel').addEventListener('input',(e)=>{pln.setFuelRatio(e.target.value);render();});
clk('#btnNextSortie',onNextSortie);clk('#btnRetrySortie',onRetry);clk('#btnDebriefHangar',onOpenHangar);
}
return{setVisible(v){el.style.display=v?'flex':'none';if(v)render();},render};
}