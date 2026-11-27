import{clamp}from '../core/mathUtils.js';
import{drawBezel,drawGaugeNeedle}from '../ui/hudThemeTokens.js';
const M=Math,R=M.round,PI=M.PI,NK='#0f172a';
export function drawEngineFuelCluster(c,x,y,w,h,ac){
drawFuelRpmDial(c,x+w/2,y+h/2,M.min(w,h)/2-2,ac);
}
export function drawFuelRpmDial(c,cx,cy,r,ac){
const f=R(clamp(ac.fuel/ac.maxFuel*100,0,100)),s=PI*.75,sp=PI*1.5;
c.save();drawBezel(c,cx,cy,r);
c.beginPath();c.arc(cx,cy,r-4,s,s+f/100*sp);
c.strokeStyle=f<20?'#b91c1c':f<40?'#d97706':'#16a34a';c.lineWidth=3.2;c.stroke();
drawGaugeNeedle(c,cx,cy,s+clamp(ac.rpm,0,1)*sp,r-6,'#b91c1c');
c.fillStyle=NK;c.font=`bold ${M.max(11,R(r*.38))}px Consolas,monospace`;
c.textAlign='center';c.fillText(f+'%',cx,cy+r*.58);
c.font='bold 8px sans-serif';c.fillText('FUEL',cx,cy-r*.32);
c.restore();
}