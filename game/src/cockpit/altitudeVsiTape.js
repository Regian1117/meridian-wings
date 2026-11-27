import{clamp,metersToFeet,mpsToFpm}from '../core/mathUtils.js';
import{drawBezel,drawGaugeNeedle}from '../ui/hudThemeTokens.js';
const M=Math,R=M.round,PI=M.PI,W='#f8fafc',SL='#94a3b8',YL='#fde68a',F=(z,s)=>`bold ${z}px `+(s?'sans-serif':'Consolas,monospace');
export function drawAltitudeVsiDial(c,cx,cy,r,ac){
const alt=M.max(0,R(metersToFeet(ac.y))),vs=R(mpsToFpm(ac.vy));
c.save();drawBezel(c,cx,cy,r);drawGaugeNeedle(c,cx,cy,-PI/2+alt%1e3/1e3*PI*2,r-6,W);
c.textAlign='center';c.fillStyle=YL;c.font=F(M.max(11,R(r*.38)));c.fillText(''+alt,cx,cy+r*.58);
c.fillStyle=SL;c.font=F(8,1);c.fillText(r>35?`VS ${vs}`:'ALT',cx,cy-r*.32);c.restore();
}
export function drawVsiGDial(c,cx,cy,r,ac){
const vs=R(mpsToFpm(ac.vy));
c.save();drawBezel(c,cx,cy,r);drawGaugeNeedle(c,cx,cy,PI+clamp(vs/1200,-1,1)*1.1,r-6,vs<-450?'#ef4444':'#34d399');
c.textAlign='center';c.fillStyle=W;c.font=F(M.max(11,R(r*.38)));c.fillText(`${ac.gLoad.toFixed(1)}G`,cx,cy+r*.58);
c.fillStyle=SL;c.font=F(8,1);c.fillText('VSI/G',cx,cy-r*.32);c.restore();
}
export function drawAltitudeTape(c,x,y,h,ac){
const alt=M.max(0,R(metersToFeet(ac.y))),vs=R(mpsToFpm(ac.vy)),w=58,cy=y+h*.5;
const ln=(x1,y1,x2,y2)=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();};
const tx=(t,px,py,cl,sz,al='center')=>{c.fillStyle=cl;c.font=F(sz);c.textAlign=al;c.fillText(t,px,py);};
c.save();c.fillStyle='#060d194d';c.beginPath();c.roundRect(x,y,w,h,5);c.fill();
c.strokeStyle='#f8fafc94';c.lineWidth=1.5;ln(x+2,y+16,x+2,y+h-16);
c.save();c.beginPath();c.rect(x+2,y+16,w-4,h-32);c.clip();c.shadowColor='#000e';c.shadowBlur=3;
const b=M.floor(alt/50)*50;c.lineWidth=1.5;
for(let a=M.max(0,b-250);a<=b+250;a+=50){
const ty=cy-(a-alt)*.58;if(ty<y+14||ty>y+h-18)continue;
c.strokeStyle=a%100?SL:W;ln(x+2,ty,x+9,ty);if(!(a%100))tx(''+a,x+11,ty+3.5,W,10,'left');
}
c.restore();c.shadowBlur=0;c.fillStyle='#040b16';c.strokeStyle='#f59e0b';c.lineWidth=1.4;
c.beginPath();c.roundRect(x+2,cy-12,w-4,24,4);c.fill();c.stroke();
tx(''+alt,x+w/2,cy+5.5,W,16);c.shadowColor='#000e';c.shadowBlur=3;
tx('ALT FT',x+w/2,y+12,YL,9);tx(`VS ${vs}`,x+w/2,y+h-5,vs<-450?'#fca5a5':'#7dd3fc',9);c.shadowBlur=0;c.restore();
}
