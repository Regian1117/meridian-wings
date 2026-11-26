import{clamp,metersToFeet,mpsToFpm}from '../core/mathUtils.js';
import{drawBezel,drawGaugeNeedle}from '../ui/hudThemeTokens.js';
const FN='Consolas,monospace';

export function drawAltitudeVsiDial(c,cx,cy,r,ac){
const alt=Math.max(0,Math.round(metersToFeet(ac.y))),vs=Math.round(mpsToFpm(ac.vy));
c.save();drawBezel(c,cx,cy,r);
drawGaugeNeedle(c,cx,cy,-Math.PI/2+((alt%1000)/1000)*Math.PI*2,r-6,'#f8fafc');
c.fillStyle='#fde68a';c.font=`bold ${Math.max(11,Math.round(r*.38))}px `+FN;c.textAlign='center';
c.fillText(String(alt),cx,cy+r*.58);
c.fillStyle='#94a3b8';c.font='bold 8px sans-serif';c.fillText(r>35?`VS ${vs}`:'ALT',cx,cy-r*.32);c.restore();
}

export function drawVsiGDial(c,cx,cy,r,ac){
const vs=Math.round(mpsToFpm(ac.vy));
c.save();drawBezel(c,cx,cy,r);
drawGaugeNeedle(c,cx,cy,Math.PI+clamp(vs/1200,-1,1)*1.1,r-6,vs<-450?'#ef4444':'#34d399');
c.fillStyle='#f8fafc';c.font=`bold ${Math.max(11,Math.round(r*.38))}px `+FN;c.textAlign='center';
c.fillText(`${ac.gLoad.toFixed(1)}G`,cx,cy+r*.58);
c.fillStyle='#94a3b8';c.font='bold 8px sans-serif';c.fillText('VSI/G',cx,cy-r*.32);c.restore();
}

export function drawAltitudeTape(c,x,y,h,ac){
const alt=Math.max(0,Math.round(metersToFeet(ac.y))),vs=Math.round(mpsToFpm(ac.vy)),w=58,cy=y+h*.5;
c.save();c.fillStyle='rgba(6,13,25,.30)';c.beginPath();c.roundRect(x,y,w,h,5);c.fill();
c.strokeStyle='rgba(248,250,252,.58)';c.lineWidth=1.5;
c.beginPath();c.moveTo(x+2,y+16);c.lineTo(x+2,y+h-16);c.stroke();
c.save();c.beginPath();c.rect(x+2,y+16,w-4,h-32);c.clip();
c.shadowColor='rgba(0,0,0,.88)';c.shadowBlur=3;
const base=Math.floor(alt/50)*50;
for(let a=Math.max(0,base-250);a<=base+250;a+=50){
const ty=cy-(a-alt)*.58;if(ty<y+14||ty>y+h-18)continue;
c.strokeStyle=a%100===0?'#f8fafc':'#94a3b8';c.lineWidth=1.5;
c.beginPath();c.moveTo(x+2,ty);c.lineTo(x+9,ty);c.stroke();
if(a%100===0){c.fillStyle='#f8fafc';c.font='bold 10px '+FN;c.textAlign='left';c.fillText(String(a),x+11,ty+3.5);}
}
c.restore();c.shadowBlur=0;c.fillStyle='#040b16';c.strokeStyle='#f59e0b';c.lineWidth=1.4;
c.beginPath();c.roundRect(x+2,cy-12,w-4,24,4);c.fill();c.stroke();
c.fillStyle='#f8fafc';c.font='bold 16px '+FN;c.textAlign='center';c.fillText(String(alt),x+w/2,cy+5.5);
c.shadowColor='rgba(0,0,0,.88)';c.shadowBlur=3;
c.fillStyle='#fde68a';c.font='bold 9px '+FN;c.fillText('ALT FT',x+w/2,y+12);
c.fillStyle=vs<-450?'#fca5a5':'#7dd3fc';c.fillText(`VS ${vs}`,x+w/2,y+h-5);c.shadowBlur=0;c.restore();
}
