import{clamp,mpsToKnots}from '../core/mathUtils.js';
import{drawBezel,drawGaugeNeedle}from '../ui/hudThemeTokens.js';
const M=Math,R=M.round,PI=M.PI,W='#f8fafc',BL='#7dd3fc',RD='#ef4444',F=(z,s)=>`bold ${z}px `+(s?'sans-serif':'Consolas,monospace');
export function drawAirspeedDial(c,cx,cy,r,ac){
const kts=R(mpsToKnots(ac.airspeed)),s=PI*.75,sp=PI*1.5;
c.save();drawBezel(c,cx,cy,r);c.lineWidth=3;
for(const[a,b,cl]of[[0,.28,RD],[.28,.56,'#e2e8f0'],[.56,.88,'#22c55e'],[.88,1,'#f59e0b']]){
c.beginPath();c.arc(cx,cy,r-4,s+a*sp,s+b*sp);c.strokeStyle=cl;c.stroke();
}
drawGaugeNeedle(c,cx,cy,s+clamp(kts/180,0,1)*sp,r-6,W);
c.textAlign='center';c.fillStyle=BL;c.font=F(M.max(11,R(r*.38)));c.fillText(''+kts,cx,cy+r*.58);
c.fillStyle='#94a3b8';c.font=F(8,1);c.fillText('SPD',cx,cy-r*.32);c.restore();
}
export function drawAirspeedTape(c,x,y,h,ac){
const kts=R(mpsToKnots(ac.airspeed)),st=ac.stallSpeedKt||52,w=54,cy=y+h*.5;
const ln=(x1,y1,x2,y2)=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();};
const tx=(t,px,py,cl,sz,al='center')=>{c.fillStyle=cl;c.font=F(sz);c.textAlign=al;c.fillText(t,px,py);};
c.save();c.fillStyle='#060d194d';c.beginPath();c.roundRect(x,y,w,h,5);c.fill();
c.strokeStyle='#f8fafc94';c.lineWidth=1.5;ln(x+w-2,y+16,x+w-2,y+h-16);
c.save();c.beginPath();c.rect(x+2,y+16,w-4,h-32);c.clip();
c.shadowColor='#000e';c.shadowBlur=3;c.lineWidth=1.6;
for(let v=30;v<=170;v+=10){
const ty=cy-(v-kts)*3;if(ty<y+14||ty>y+h-18)continue;
c.strokeStyle=v<=st?RD:W;ln(x+w-9,ty,x+w-2,ty);
tx(''+v,x+w-12,ty+3.5,v<=st?'#fca5a5':W,10,'right');
}
c.restore();c.shadowBlur=0;c.fillStyle='#040b16';c.strokeStyle='#38bdf8';c.lineWidth=1.4;
c.beginPath();c.roundRect(x+2,cy-12,w-4,24,4);c.fill();c.stroke();
tx(''+kts,x+w/2,cy+5.5,W,16);c.shadowColor='#000e';c.shadowBlur=3;
tx('SPD KT',x+w/2,y+12,BL,9);tx(`AoA ${ac.aoaDeg.toFixed(1)}°`,x+w/2,y+h-5,W,9);c.shadowBlur=0;c.restore();
}
