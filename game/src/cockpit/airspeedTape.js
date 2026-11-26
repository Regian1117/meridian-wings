import{clamp,mpsToKnots}from '../core/mathUtils.js';
import{drawBezel,drawGaugeNeedle}from '../ui/hudThemeTokens.js';
const FN='Consolas,monospace';

export function drawAirspeedDial(c,cx,cy,r,ac){
const kts=Math.round(mpsToKnots(ac.airspeed)),s=Math.PI*.75,sp=Math.PI*1.5;
c.save();drawBezel(c,cx,cy,r);
for(const[a,b,col]of[[0,.28,'#ef4444'],[.28,.56,'#e2e8f0'],[.56,.88,'#22c55e'],[.88,1,'#f59e0b']]){
c.beginPath();c.arc(cx,cy,r-4,s+a*sp,s+b*sp);c.strokeStyle=col;c.lineWidth=3;c.stroke();
}
drawGaugeNeedle(c,cx,cy,s+clamp(kts/180,0,1)*sp,r-6,'#f8fafc');
c.fillStyle='#7dd3fc';c.font=`bold ${Math.max(11,Math.round(r*.38))}px `+FN;c.textAlign='center';
c.fillText(String(kts),cx,cy+r*.58);
c.fillStyle='#94a3b8';c.font='bold 8px sans-serif';c.fillText('SPD',cx,cy-r*.32);c.restore();
}
export function drawAirspeedTape(c,x,y,h,ac){
const kts=Math.round(mpsToKnots(ac.airspeed)),st=ac.stallSpeedKt||52,w=54,cy=y+h*.5;
c.save();c.fillStyle='rgba(6,13,25,.30)';c.beginPath();c.roundRect(x,y,w,h,5);c.fill();
c.strokeStyle='rgba(248,250,252,.58)';c.lineWidth=1.5;
c.beginPath();c.moveTo(x+w-2,y+16);c.lineTo(x+w-2,y+h-16);c.stroke();
c.save();c.beginPath();c.rect(x+2,y+16,w-4,h-32);c.clip();
c.shadowColor='rgba(0,0,0,.88)';c.shadowBlur=3;
for(let v=30;v<=170;v+=10){
const ty=cy-(v-kts)*3;if(ty<y+14||ty>y+h-18)continue;
c.strokeStyle=v<=st?'#ef4444':'#f8fafc';c.lineWidth=1.6;
c.beginPath();c.moveTo(x+w-9,ty);c.lineTo(x+w-2,ty);c.stroke();
c.fillStyle=v<=st?'#fca5a5':'#f8fafc';c.font='bold 10px '+FN;c.textAlign='right';c.fillText(String(v),x+w-12,ty+3.5);
}
c.restore();c.shadowBlur=0;c.fillStyle='#040b16';c.strokeStyle='#38bdf8';c.lineWidth=1.4;
c.beginPath();c.roundRect(x+2,cy-12,w-4,24,4);c.fill();c.stroke();
c.fillStyle='#f8fafc';c.font='bold 16px '+FN;c.textAlign='center';c.fillText(String(kts),x+w/2,cy+5.5);
c.shadowColor='rgba(0,0,0,.88)';c.shadowBlur=3;
c.fillStyle='#7dd3fc';c.font='bold 9px '+FN;c.fillText('SPD KT',x+w/2,y+12);
c.fillStyle='#f8fafc';c.fillText(`AoA ${ac.aoaDeg.toFixed(1)}°`,x+w/2,y+h-5);c.shadowBlur=0;c.restore();
}