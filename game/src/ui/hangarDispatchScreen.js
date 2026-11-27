export function createHangarDispatchScreen(uiRoot,state,planner,deps){
return buildHangarUi(uiRoot,state,planner,deps);
}
import{MISSIONS as M}from '../missions/missionRegistry.js';
import{AIRFRAME_REFITS as AF}from '../progression/airframeRefits.js';
import{FLEET_AIRCRAFT as FA}from '../aircraft/aircraftCatalog.js';
import{iconMarkup as ic}from './vectorIcons.js';
const PN=[[115,345],[335,225],[390,125],[430,305],[88,125],[255,415]],MS=M.slice(0,6);
const NM=['COASTAL RINGS','NIGHT HARBOR','HEAVY CARGO','BEACON X-WIND','CALDERA GLIDE','SQUALL FIRE'];
function buildHangarUi(uiR,st,pln,{onLaunch}){
const el=document.createElement('section');el.id='hangarScreen';el.className='p';el.style.display='none';uiR.appendChild(el);
const mp=(a,f)=>a.map(f).join(''),q=s=>el.querySelector(s),on=(n,e,f)=>n.addEventListener(e,f);
const AM='#fbbf24',CY='#38bdf8',DK='#06101d',YL='#fef08a',PI2=Math.PI*2;
function drawMap(selId){
const cv=q('#hangarSectorMap');if(!cv)return;
const c=cv.getContext('2d'),W=cv.width,H=cv.height,bg=c.createLinearGradient(0,0,W,H);
const bp=()=>c.beginPath(),lw=n=>c.lineWidth=n,mt=(x,y)=>c.moveTo(x,y),lt=(x,y)=>c.lineTo(x,y),gd=(g,a)=>a.map(([o,k])=>g.addColorStop(o,k));
const d=(f,s)=>{if(f){c.fillStyle=f;c.fill();}if(s){c.strokeStyle=s;c.stroke();}};
const ci=(x,y,r,f,s)=>{bp();c.arc(x,y,r,0,PI2);d(f,s);};
const e2=(x,y,rx,ry,r,f,s)=>{bp();c.ellipse(x,y,rx,ry,r,0,PI2);d(f,s);};
const tx=(t,x,y,cl,s=10,al='center')=>{c.fillStyle=cl;c.font=`bold ${s}px Consolas,monospace`;c.textAlign=al;c.fillText(t,x,y);};
gd(bg,[[0,'#0e486c'],[.55,'#136482'],[1,'#187a94']]);c.fillStyle=bg;c.fillRect(0,0,W,H);lw(1.2);
[[215,250,152,102],[88,125,64,48],[405,175,80,58]].map(([x,y,rx,ry])=>e2(x,y,rx,ry,0,0,'#7dd3fc38'));
lw(1.8);[[215,258,96,60],[88,125,50,36],[390,125,44,30],[430,305,38,26],[115,365,36,22]].map(([x,y,rx,ry],i)=>e2(x,y,rx,ry,-.15,i%2?'#4a9a4e':'#36844a','#ead69e'));
const cg=c.createRadialGradient(88,125,2,88,125,24);gd(cg,[[0,'#fb923c'],[.55,'#ea580c'],[1,'#4a9a4e00']]);
ci(88,125,24,cg);c.fillStyle='#0f172a';c.fillRect(180,268,84,8);tx('RWY 27 HARBOR',178,260,'#fff',11,'left');
c.setLineDash([7,5]);c.strokeStyle=AM;lw(2.4);bp();PN.map(([x,y],i)=>i?lt(x,y):mt(x,y));c.stroke();c.setLineDash([]);
lw(2);MS.map((m,i)=>{
const[x,y]=PN[i],act=m.id===selId;
ci(x,y,act?18:13,act?AM+'55':CY+'44');ci(x,y,act?10.5:8.5,act?AM:CY,DK);
tx(''+(i+1),x,y+3.5,DK,10.5);tx(NM[i],x,y+22,act?YL:'#f8fafc');
});
ci(458,58,21,'#071224',CY);c.strokeStyle='#f8fafc';bp();
for(const g of[-1,1]){mt(458,58+g*13);lt(458,58+g*19);mt(458+g*13,58);lt(458+g*19,58);}
c.stroke();c.strokeStyle='#facc15';lw(2.5);bp();mt(458,70);lt(458,44);c.stroke();
bp();mt(458,42);lt(453,51);lt(463,51);c.closePath();d('#facc15');
lw(2);bp();c.roundRect(368,468,128,30,6);d('#f59e0b',YL);
tx('BEST: A+',432,489,'#08101c',17);tx('ARCHIPELAGO SECTOR CHART',14,24,YL,13.5,'left');
tx(`SQUALL FRONT ${st.weather?.crosswindKt??12} KT · CHOOSE SORTIE`,14,H-14,'#bae6fd',11.5,'left');
}
function render(){
const{metrics:mt}=pln.getSummary(),lg=st.logbook,ld=st.loadout,sel=MS.find(m=>m.id===ld.missionId)||MS[0];
const dv=(k,h)=>`<div class=${k}>${h}</div>`,lb=t=>dv('sl',t),bt=(k,a,t,h)=>`<button class="${k}${a?' active':''}" ${t}>${h}</button>`;
el.innerHTML=dv('hd',`<h2>MERIDIAN ARCHIPELAGO DISPATCH</h2>${dv('kr',`6 SORTIES · ${lg.stars}/${lg.maxStars} STARS · $${lg.credits}`)}`)
+dv('hg',`<canvas id=hangarSectorMap width=510 height=510></canvas>`+dv('hs',
lb('CAMPAIGN SORTIE ROSTER')+dv('ml',mp(MS,(m,i)=>{
const act=m.id===sel.id,clr=i<4&&!act;
return bt('cd',act,`data-mission="${m.id}"`,`${dv('title',`0${i+1} `+NM[i])}<div class="tag ${clr?'ok':act?'cur':''}">${act?`ACTIVE · ${m.crosswindKt}KT X-WIND`:clr?'3-STAR GOLD':`${m.crosswindKt}KT · ${m.timeOfDay.toUpperCase()}`}</div>`);
}))
+lb(`${ic('plane')} AIRCRAFT FLEET (4 HULLS)`)+dv('fr',mp(FA,a=>bt('mc',ld.aircraftId===a.id,`style="border-left:4px solid ${a.bar}" data-craft="${a.id}"`,`${dv('tag',a.code)}<b>${a.name.slice(6).toUpperCase()}</b>`)))
+dv('sb',dv('mr',`<span>FUEL ${mt.fuelPct}% · ${mt.rangeNm} NM</span><span>${mt.payloadKg} KG · STALL ${mt.stallSpeedKt} KT</span>`)+`<input id=fuelSlider type=range min=.25 max=.9 step=.05 value="${ld.fuelRatio}">`)
+dv('rr',mp(AF,r=>bt('mc',ld.refitId===r.id,`data-refit="${r.id}"`,`${dv('tag','REFIT')}<b>${r.shortTag}</b>`)))
+`<button id=btnLaunchSortie class="bt bp">► FLY SORTIE</button>`));
drawMap(sel.id);
on(q('#hangarSectorMap'),'click',e=>{const rc=e.target.getBoundingClientRect(),mx=(e.clientX-rc.left)*510/rc.width,my=(e.clientY-rc.top)*510/rc.height,hit=PN.findIndex(([px,py])=>Math.hypot(mx-px,my-py)<24);if(hit>=0&&MS[hit]){pln.setMission(MS[hit].id);render();}});
[['mission',pln.setMission],['craft',pln.setAircraft],['refit',pln.setRefit]].map(([k,f])=>el.querySelectorAll(`[data-${k}]`).forEach(b=>on(b,'click',()=>{f(b.dataset[k]);render();})));
on(q('#fuelSlider'),'input',e=>{pln.setFuelRatio(e.target.value);render();});on(q('#btnLaunchSortie'),'click',onLaunch);
}
return{setVisible(v){el.style.display=v?'grid':'none';if(v)render();},render};
}
