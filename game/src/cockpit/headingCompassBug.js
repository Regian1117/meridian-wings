import{DEG_TO_RAD,headingFromYaw}from '../core/mathUtils.js';
import{drawBezel}from '../ui/hudThemeTokens.js';

export function drawHeadingCompass(c,cx,cy,r,ac,brg=270){
const hdg=Math.round(headingFromYaw(ac.yaw));
c.save();drawBezel(c,cx,cy,r);c.save();c.translate(cx,cy);c.rotate(-hdg*DEG_TO_RAD);
c.font='bold 8.5px sans-serif';c.textAlign='center';c.textBaseline='middle';
for(const[d,l]of[[0,'N'],[90,'E'],[180,'S'],[270,'W']]){
const a=(d-90)*DEG_TO_RAD;c.fillStyle=l==='N'?'#ef4444':'#cbd5e1';
c.fillText(l,Math.cos(a)*(r-9),Math.sin(a)*(r-9));
}
const ba=(brg-90)*DEG_TO_RAD;
c.fillStyle='#38bdf8';c.beginPath();c.arc(Math.cos(ba)*(r-4),Math.sin(ba)*(r-4),3.5,0,Math.PI*2);c.fill();
c.restore();c.fillStyle='#040a14';c.fillRect(cx-r*.52,cy-9,r*1.04,18);
c.strokeStyle='#38bdf8';c.lineWidth=1.2;c.strokeRect(cx-r*.52,cy-9,r*1.04,18);
c.fillStyle='#f8fafc';c.font=`bold ${Math.max(10, Math.round(r * .34))}px Consolas,monospace`;c.textAlign='center';
c.fillText(`${String(hdg).padStart(3, '0')}°`,cx,cy+4);c.restore();
}
export function drawHeadingTape(c,cx,y,w,ac,brg=270){
const hdg=Math.round(headingFromYaw(ac.yaw)),h=26,x=cx-w/2;
c.save();c.fillStyle='rgba(6,13,25,.48)';c.strokeStyle='rgba(56,189,248,.45)';c.lineWidth=1;
c.beginPath();c.roundRect(x,y,w,h,5);c.fill();c.stroke();
c.save();c.beginPath();c.rect(x+4,y,w-8,h);c.clip();
for(let off=-45;off<=45;off+=15){
const d=((Math.round((hdg+off)/15)*15)%360+360)%360,tx=cx+(((d-hdg+540)%360)-180)*4;
if(Math.abs(tx-cx)<32)continue;
c.strokeStyle='#7dd3fc';c.lineWidth=1.2;c.beginPath();c.moveTo(tx,y+18);c.lineTo(tx,y+23);c.stroke();
c.fillStyle=d===270?'#7dd3fc':'#f8fafc';c.font='bold 10px Consolas,monospace';c.textAlign='center';c.fillText(String(d).padStart(3,'0'),tx,y+13.5);
}
c.fillStyle='#38bdf8';c.beginPath();c.arc(cx+(((brg-hdg+540)%360)-180)*4,y+h-3,3,0,Math.PI*2);c.fill();
c.restore();c.fillStyle='#040b16';c.strokeStyle='#38bdf8';c.lineWidth=1.4;
c.beginPath();c.roundRect(cx-28,y+2,56,21,3);c.fill();c.stroke();
c.fillStyle='#f8fafc';c.font='bold 12.5px Consolas,monospace';c.textAlign='center';c.fillText(`${String(hdg).padStart(3,'0')}°`,cx,y+16.5);c.restore();
}