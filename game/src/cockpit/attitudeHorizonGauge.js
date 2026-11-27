import{clamp}from '../core/mathUtils.js';
import{drawBezel}from '../ui/hudThemeTokens.js';
const PI=Math.PI,P2=PI*2,bp=c=>c.beginPath(),ln=(c,st,lw,a)=>{c.strokeStyle=st;c.lineWidth=lw;bp(c);a.map((q,i)=>q=='m'?0:i&&a[i-1]!='m'?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();};
export function drawAttitudeHorizon(c,cx,cy,r,ac){
c.save();drawBezel(c,cx,cy,r);c.save();
bp(c);c.arc(cx,cy,r-1,0,P2);c.clip();
c.translate(cx,cy);c.rotate(-ac.roll);c.translate(0,clamp(ac.pitch*r*2.1,-r*.9,r*.9));
c.fillStyle='#2084d2';c.fillRect(-r*2,-r*2,r*4,r*2);
c.fillStyle='#925624';c.fillRect(-r*2,0,r*4,r*2);
ln(c,'#f8fafc',1.8,[[-r*1.4,0],[r*1.4,0]]);
ln(c,'#f8fafc',1.3,[[-r*.26,-r*.34],[r*.26,-r*.34],'m',[-r*.26,r*.34],[r*.26,r*.34]]);
c.restore();c.strokeStyle='#d6a548';c.lineWidth=1.8;bp(c);c.arc(cx,cy,r,0,P2);c.stroke();
ln(c,'#facc15',2.6,[[cx-r*.42,cy],[cx-r*.14,cy],[cx-r*.14,cy+4],'m',[cx+r*.14,cy+4],[cx+r*.14,cy],[cx+r*.42,cy]]);
c.restore();
}
export function drawHudPitchReticle(c,cx,cy,ac){
c.save();c.translate(cx,cy-26);c.rotate(-ac.roll*.7);c.shadowColor='#030912e0';c.shadowBlur=4;
c.strokeStyle='#34d399b8';c.fillStyle='#6ee7b7d9';c.font='bold 9.5px Consolas,monospace';c.lineWidth=1.6;
for(const p of[-5,0,5]){
const py=-p*PI/180*140+ac.pitch*110,g=24,l=p?26:44,tk=p>0?5:-5;
bp(c);c.moveTo(-g-l,py);c.lineTo(-g,py);if(p)c.lineTo(-g,py+tk);
c.moveTo(g,p?py+tk:py);if(p)c.lineTo(g,py);c.lineTo(g+l,py);c.stroke();
if(p){c.textAlign='right';c.fillText(p>0?'+5':'-5',-g-l-4,py+3);}
}
c.strokeStyle='#38bdf8c7';c.lineWidth=1.8;bp(c);c.arc(0,10,7.5,0,P2);c.stroke();
ln(c,'#38bdf8c7',1.8,[[-16,10],[-7.5,10],'m',[7.5,10],[16,10],'m',[0,2.5],[0,-3]]);
ln(c,'#34d399bf',1.8,[[-9,25],[0,20],[9,25]]);
c.restore();
}