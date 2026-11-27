import{clamp,metersToFeet,mpsToFpm}from '../core/mathUtils.js';
import{drawBezel,drawGaugeNeedle}from '../ui/hudThemeTokens.js';
const M=Math,R=M.round,PI=M.PI,NK='#0f172a',RD='#b91c1c',GN='#16a34a',F=(z,s)=>`bold ${z}px `+(s?'sans-serif':'Consolas,monospace');
export function drawAltitudeVsiDial(c,cx,cy,r,ac){
const alt=M.max(0,R(metersToFeet(ac.y))),vs=R(mpsToFpm(ac.vy));
c.save();drawBezel(c,cx,cy,r);drawGaugeNeedle(c,cx,cy,-PI/2+alt%1e3/1e3*PI*2,r-6,RD);
c.textAlign='center';c.fillStyle=NK;c.font=F(M.max(11,R(r*.38)));c.fillText(''+alt,cx,cy+r*.58);
c.fillStyle='#334155';c.font=F(8,1);c.fillText(r>35?`VS ${vs}`:'ALT',cx,cy-r*.32);c.restore();
}
export function drawVsiGDial(c,cx,cy,r,ac){
const vs=R(mpsToFpm(ac.vy)),wh=M.max(12,R(r*.38)),ww=r*1.04,n=clamp(vs/1200,-1,1);
c.save();drawBezel(c,cx,cy,r);
c.beginPath();c.arc(cx,cy,r-4,PI,PI+n*1.1,n<0);c.strokeStyle=n<0?RD:GN;c.lineWidth=3;c.stroke();
drawGaugeNeedle(c,cx,cy,PI+n*1.1,r-6,RD);
c.fillStyle=NK;c.strokeStyle='#d6a548';c.lineWidth=1;c.beginPath();c.roundRect(cx-ww/2,cy+r*.25,ww,wh,3);c.fill();c.stroke();
c.textAlign='center';c.fillStyle=vs<-450?'#fca5a5':'#6ee7b7';c.font=F(M.max(9.5,R(r*.32)));c.fillText((vs>=0?'+':'')+vs,cx,cy+r*.25+wh*.78);
c.fillStyle=NK;c.font=F(7.5,1);c.fillText('UP',cx-r*.48,cy-r*.22);c.fillText('DN',cx-r*.48,cy+r*.32);c.fillText('VSI',cx,cy-r*.36);c.restore();
}
export function drawAltitudeTape(c,x,y,h,ac){
const alt=M.max(0,R(metersToFeet(ac.y))),vs=R(mpsToFpm(ac.vy)),w=58,cy=y+h*.5,tx=(t,py,cl,sz)=>{c.fillStyle=cl;c.font=F(sz);c.fillText(t,x+w/2,py);};
c.save();c.textAlign='center';c.fillStyle='#14100ce6';c.strokeStyle='#d6a548';c.lineWidth=1.4;
c.beginPath();c.roundRect(x,cy-36,w,72,5);c.fill();c.stroke();
tx('ALT FT',cy-20,'#fde68a',9);tx(''+alt,cy+6,'#f8f1e3',17);
tx(`VS ${vs}`,cy+24,vs<-450?'#fca5a5':'#7dd3fc',9);c.restore();
}