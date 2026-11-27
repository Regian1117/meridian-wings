import{clamp}from '../core/mathUtils.js';
import{getSubsystemModifiers}from '../flight/airframeDamage.js';
export function drawDamageIntegrityPanel(c,x,y,ac){
drawPressuresCard(c,x,y,{aircraft:ac,weather:{crosswindKt:12},loadout:{fuelRatio:.62}});
}
export function drawPressuresCard(c,x,y,st){
const M=Math,R=M.round,ac=st.aircraft,f=R(clamp(ac.fuel/M.max(1,ac.maxFuel)*100,0,100)),FN='Consolas,monospace';
const eng=R(ac.engineHealth??100),wng=R(ac.wingHealth??100),str=R(ac.strutHealth??100),mod=getSubsystemModifiers(ac);
const pwrLoss=R((1-mod.thrustMult)*100),brkLoss=R((1-mod.brakeMult)*100),xw=R(st.weather?.crosswindKt??12),fl=R(ac.flapsDeg||0),mix=R((ac.mixtureRatio??.78)*100);
const w=324,h=128,warn=f<20||eng<80||wng<80||str<80,bx=x+w-102,bw=90;
const row=(i,txt,pct,cl,tcl)=>{
const ry=y+24+i*24;
c.fillStyle=tcl;c.fillText(txt,x+12,ry);
c.fillStyle='#1e293b';c.fillRect(bx,ry-8,bw,8);
c.fillStyle=cl;c.fillRect(bx,ry-8,bw*clamp(pct,0,100)/100,8);
};
c.save();c.fillStyle='#070f1deb';c.strokeStyle=warn?'#ef4444d1':'#f59e0bc2';
c.lineWidth=1.3;c.beginPath();c.roundRect(x,y,w,h,8);c.fill();c.stroke();
c.fillStyle='#f59e0b';c.fillRect(x+14,y,w-28,2.5);
c.font='bold 11.5px '+FN;c.textAlign='left';
row(0,`FUEL ${f}% · RTB 14:00`,f,f<20?'#ef4444':'#22c55e',f<20?'#fca5a5':'#6ee7b7');
row(1,`ENG  ${eng}% · ${pwrLoss>0?`PWR -${pwrLoss}%`:'NOMINAL'}`,eng,eng<80?'#f97316':'#38bdf8',eng<80?'#fbbf24':'#e2e8f0');
row(2,`WING ${wng}% · ${mod.rollBias>0?'ROLL BIAS+':'LEVEL'}`,wng,wng<80?'#f97316':'#38bdf8',wng<80?'#fbbf24':'#e2e8f0');
row(3,`GEAR ${str}% · ${brkLoss>0?`BRK -${brkLoss}%`:'NORMAL'}`,str,str<80?'#f97316':'#22c55e',str<80?'#fde68a':'#6ee7b7');
c.font='bold 11px '+FN;c.fillStyle='#7dd3fc';
c.fillText(`WIND 250°/${xw}KT · FLAP ${fl}° · MIX ${mix}%`,x+12,y+118);
c.restore();
}
