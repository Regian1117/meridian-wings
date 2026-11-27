import{clamp}from '../core/mathUtils.js';
import{getSubsystemModifiers}from '../flight/airframeDamage.js';
import{HUD_THEME as T,drawParchmentCard as dPC}from '../ui/hudThemeTokens.js';
export function drawDamageIntegrityPanel(c,x,y,ac){
drawPressuresCard(c,x,y,{aircraft:ac,weather:{crosswindKt:12},loadout:{fuelRatio:.62}});
}
const hc=v=>v>=90?'#22c55e':v>=75?'#f59e0b':v>=55?'#f97316':'#ef4444';
export function drawPressuresCard(c,x,y,st,cw=354,ch=184){
const M=Math,R=M.round,ac=st.aircraft,f=R(clamp(ac.fuel/M.max(1,ac.maxFuel)*100,0,100)),wL=R((ac.waterTankPct||72)*25).toLocaleString();
const eng=R(ac.engineHealth??100),wng=R(ac.wingHealth??100),rw=R(ac.rightWingHealth??100),flp=R(ac.flapHealth??eng),hull=R(ac.airframe??100);
const mod=getSubsystemModifiers(ac),pl=R((1-mod.thrustMult)*100),xw=R(st.weather?.crosswindKt??12);
const n=cw<280,cx=x+(n?42:46),cy=y+78,rx=x+(n?86:98),bw=cw-(n?96:110),rowH=ch<172?24:28,fn=z=>`bold ${z}px Consolas,monospace`;
c.save();
dPC(c,x,y,cw,ch,`AIRFRAME ${hull}% · WATER ${wL} L`);
c.fillStyle=hc(hull);c.beginPath();c.roundRect(cx-4,cy-22,8,44,4);c.fill();c.fillRect(cx-13,cy+15,26,5);
c.fillStyle=hc(wng);c.fillRect(cx-30,cy-4,26,7);c.fillStyle=hc(rw);c.fillRect(cx+4,cy-4,26,7);
c.fillStyle=hc(eng);c.beginPath();c.arc(cx,cy-23,5.5,0,M.PI*2);c.fill();c.fillStyle=T.gd;c.fillRect(cx-10,cy-29,20,2.5);
c.font=fn(10.5);c.textAlign='center';c.fillStyle=T.ik;
c.fillText(`HULL ${hull}%`,cx,cy+40);c.fillText(`STALL ${ac.stallSpeedKt||54}K`,cx,cy+54);
c.textAlign='left';c.font=fn(n?9.2:11);
[[`BINGO ${f}% · ${f<25?'8.5NM / 3:40':'24NM RES'}`,f,f<25?'#ef4444':T.em,f<25?T.rd:T.em],
[`ENG-1 ${eng}% · PWR -${pl}%${eng<85?' HOT':''}`,eng,hc(eng),eng<85?T.am:T.ik],
[`L-WING ${wng}% · ${mod.rollBias>0?'ROLLS RIGHT':'LEVEL'}`,wng,hc(wng),wng<85?T.am:T.ik],
[flp<85?`L-FLAP STUCK 14° (${flp}%)`:`L-FLAP ${flp}% · NOMINAL`,flp,flp<85?'#f97316':hc(flp),flp<85?T.am:T.ik]]
.map(([t,pct,cl,tcl],i)=>{
const ry=y+38+i*rowH;c.fillStyle=tcl;c.fillText(t,rx,ry);
c.fillStyle=T.tr;c.fillRect(rx,ry+5,bw,6);c.fillStyle=cl;c.fillRect(rx,ry+5,bw*clamp(pct,0,100)/100,6);
});
c.font=fn(10.5);c.fillStyle=T.ik;
c.fillText(`${mod.rollBias>0?'HOLD LEFT STICK · ':''}XWIND ${xw}KT L`,x+12,y+ch-10);
c.restore();
}