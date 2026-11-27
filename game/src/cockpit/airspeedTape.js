import{clamp,mpsToKnots}from '../core/mathUtils.js';
import{drawBezel,drawGaugeNeedle}from '../ui/hudThemeTokens.js';
const M=Math,R=M.round,PI=M.PI,NK='#0f172a',W='#f8f1e3',F=(z,s)=>`bold ${z}px `+(s?'sans-serif':'Consolas,monospace');
export function drawAirspeedDial(c,cx,cy,r,ac){
const kts=R(mpsToKnots(ac.airspeed)),s=PI*.75,sp=PI*1.5,wh=M.max(13,R(r*.4)),ww=r*.96;
c.save();drawBezel(c,cx,cy,r);c.lineWidth=3.2;
for(const[a,b,cl]of[[0,.28,'#b91c1c'],[.28,.56,'#475569'],[.56,.88,'#16a34a'],[.88,1,'#d97706']]){
c.beginPath();c.arc(cx,cy,r-4,s+a*sp,s+b*sp);c.strokeStyle=cl;c.stroke();
}
c.fillStyle=NK;c.strokeStyle='#d6a548';c.lineWidth=1;c.beginPath();c.roundRect(cx-ww/2,cy+r*.24,ww,wh,3);c.fill();c.stroke();
drawGaugeNeedle(c,cx,cy,s+clamp(kts/180,0,1)*sp,r-6,'#b91c1c');
c.textAlign='center';c.fillStyle=W;c.font=F(M.max(10.5,R(r*.35)));c.fillText(''+kts,cx,cy+r*.24+wh*.78);
c.fillStyle=NK;c.font=F(8,1);c.fillText('SPD',cx,cy-r*.32);c.restore();
}
export function drawAirspeedTape(c,x,y,h,ac){
const kts=R(mpsToKnots(ac.airspeed)),st=ac.stallSpeedKt||52,w=56,cy=y+h*.5,tx=(t,py,cl,sz)=>{c.fillStyle=cl;c.font=F(sz);c.fillText(t,x+w/2,py);};
c.save();c.textAlign='center';c.fillStyle='#14100ce6';c.strokeStyle='#d6a548';c.lineWidth=1.4;
c.beginPath();c.roundRect(x,cy-36,w,72,5);c.fill();c.stroke();
tx('SPD KT',cy-20,'#7dd3fc',9);tx(''+kts,cy+6,kts<=st?'#fca5a5':W,18);
tx(`AoA ${ac.aoaDeg.toFixed(1)}°`,cy+24,'#f8c85c',9);
c.restore();
}