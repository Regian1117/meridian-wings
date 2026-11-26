import{clamp}from '../core/mathUtils.js';

export function drawDamageIntegrityPanel(c,x,y,ac){
drawPressuresCard(c,x,y,{aircraft:ac,weather:{crosswindKt:12},loadout:{fuelRatio:.62}});
}

export function drawPressuresCard(c,x,y,st){
const ac=st.aircraft,f=Math.round(clamp((ac.fuel/ac.maxFuel)*100,0,100)),fm=Math.round((f/100)*29),FN='Consolas,monospace';
const dmg=clamp(100-ac.airframe,0,100),ld=Math.round((1-clamp(st.loadout?.fuelRatio??.62,.2,.9))*420);
const xw=Math.round(st.weather?.crosswindKt??12),sm=st.mission?.id==='stormBeaconRescue',w=238,h=86,warn=dmg>=12;
const fr=(bx,by,bw,cl)=>{c.fillStyle=cl;c.fillRect(bx,by,bw,6);};
c.save();c.fillStyle='#060d19c7';c.strokeStyle=warn?'#ef4444d1':'#94a3b86b';
c.lineWidth=1.3;c.beginPath();c.roundRect(x,y,w,h,7);c.fill();c.stroke();
c.font='bold 11px '+FN;c.textAlign='left';
c.fillStyle=sm?'#fbbf24':'#f8fafc';
c.fillText(sm?`WATER TANK ${Math.round(ac.waterTankPct||80)}% · HYD WARN`:`LOAD ${ld} KG · STALL ${ac.stallSpeedKt||54} KT`,x+10,y+17);
c.fillStyle=f<20?'#fca5a5':'#fde68a';c.fillText(`FUEL ${f}% · ${fm} MIN`,x+10,y+34);
fr(x+10,y+38,w-20,'#1e293b');fr(x+10,y+38,((w-20)*f)/100,f<20?'#ef4444':'#34d399');
c.fillStyle=warn?'#fca5a5':'#f8fafc';c.fillText(`DAMAGE ${dmg}% · LIMIT 20%`,x+10,y+57);
fr(x+10,y+61,w-20,'#1e293b');fr(x+10,y+61,(w-20)*clamp(dmg/20,0,1),warn?'#ef4444':'#38bdf8');
c.fillStyle=sm?'#fca5a5':xw>=15?'#fbbf24':'#7dd3fc';
c.fillText(sm?`ENG-1 OUT · X-WIND ${xw} KT`:`X-WIND ${xw} KT · GUST ${xw+4}`,x+10,y+79);
c.restore();
}
