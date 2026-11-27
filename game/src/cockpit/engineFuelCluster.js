import{clamp}from '../core/mathUtils.js';
import{drawBezel,drawGaugeNeedle}from '../ui/hudThemeTokens.js';
const M=Math,R=M.round,PI=M.PI,FN='Consolas,monospace';
export function drawEngineFuelCluster(c,x,y,w,h,ac){
drawFuelRpmDial(c,x+w/2,y+h/2,M.min(w,h)/2-2,ac);
}
export function drawFuelRpmDial(c,cx,cy,r,ac){
const f=R(clamp(ac.fuel/ac.maxFuel*100,0,100)),s=PI*.75,sp=PI*1.5;
c.save();
drawBezel(c,cx,cy,r);
c.beginPath();
c.arc(cx,cy,r-4,s,s+f/100*sp);
c.strokeStyle=f<20?'#ef4444':'#f59e0b';
c.lineWidth=3;
c.stroke();
drawGaugeNeedle(c,cx,cy,s+clamp(ac.rpm,0,1)*sp,r-6,'#38bdf8');
c.fillStyle='#fde68a';
c.font=`bold ${M.max(11,R(r*.38))}px `+FN;
c.textAlign='center';
c.fillText(f+'%',cx,cy+r*.58);
c.fillStyle='#94a3b8';
c.font='bold 8px sans-serif';
c.fillText('FUEL',cx,cy-r*.32);
c.restore();
}
