import{clamp}from '../core/mathUtils.js';

export function drawDamageIntegrityPanel(c,x,y,ac){
drawPressuresCard(c,x,y,{aircraft:ac,weather:{crosswindKt:12},loadout:{fuelRatio:.62}});
}

export function drawPressuresCard(c,x,y,st){
const ac=st.aircraft,f=Math.round(clamp((ac.fuel/ac.maxFuel)*100,0,100)),fm=Math.round((f/100)*29);
const dmg=clamp(100-ac.airframe,0,100),ld=Math.round((1-clamp(st.loadout?.fuelRatio??.62,.2,.9))*420);
const xw=Math.round(st.weather?.crosswindKt??12),sm=st.mission?.id==='stormBeaconRescue';
const ice=Math.round(ac.wingIcePct||0),w=246,h=92,warn=dmg>=12;
c.save();c.fillStyle='rgba(6,13,25,.78)';c.strokeStyle=warn?'rgba(239,68,68,.82)':'rgba(148,163,184,.42)';
c.lineWidth=1.3;c.beginPath();c.roundRect(x,y,w,h,7);c.fill();c.stroke();
c.font='bold 11px Consolas,monospace';c.textAlign='left';
c.fillStyle=sm?'#fbbf24':'#f8fafc';
c.fillText(sm?`WATER TANK ${Math.round(ac.waterTankPct||80)}% · HYD WARN`:`LOAD ${ld} KG · ${ice>0?`ICE ${ice}% [I]`:`STALL ${ac.stallSpeedKt||52} KT`}`,x+10,y+17);
c.fillStyle=f<20?'#fca5a5':'#fde68a';c.fillText(`FUEL ${f}% · ${fm} MIN`,x+10,y+34);
c.fillStyle='#1e293b';c.fillRect(x+10,y+38,w-20,6);
c.fillStyle=f<20?'#ef4444':'#34d399';c.fillRect(x+10,y+38,((w-20)*f)/100,6);
c.fillStyle=warn?'#fca5a5':'#f8fafc';c.fillText(`DAMAGE ${dmg}% · LIMIT 20%`,x+10,y+58);
c.fillStyle='#1e293b';c.fillRect(x+10,y+62,w-20,6);
c.fillStyle=warn?'#ef4444':'#38bdf8';c.fillRect(x+10,y+62,(w-20)*clamp(dmg/20,0,1),6);
c.fillStyle=sm?'#fca5a5':xw>=15?'#fbbf24':'#7dd3fc';
c.fillText(sm?`OIL SMOKE · X-WIND ${xw} KT`:`X-WIND ${xw} KT · GUST ${xw+4}`,x+10,y+82);
c.restore();
}
