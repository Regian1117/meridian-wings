import{DEG_TO_RAD,headingFromYaw}from '../core/mathUtils.js';
import{drawBezel}from '../ui/hudThemeTokens.js';
const M=Math,R=M.round,PI=M.PI,D=DEG_TO_RAD,NK='#0f172a',W='#f8f1e3',CY='#0284c7',F=(z,s)=>`bold ${z}px `+(s?'sans-serif':'Consolas,monospace'),pad=n=>(''+n).padStart(3,'0')+'°';
export function drawHeadingCompass(c,cx,cy,r,ac,brg=270){
const hdg=R(headingFromYaw(ac.yaw)),tx=(t,x,y,cl,sz)=>{c.fillStyle=cl;c.font=sz;c.fillText(t,x,y);};
c.save();drawBezel(c,cx,cy,r);c.save();c.translate(cx,cy);c.rotate(-hdg*D);
c.textAlign='center';c.textBaseline='middle';
for(const[d,l]of[[0,'N'],[90,'E'],[180,'S'],[270,'W']]){const a=(d-90)*D;tx(l,M.cos(a)*(r-9),M.sin(a)*(r-9),l=='N'?'#b91c1c':NK,F(8.5,1));}
const ba=(brg-90)*D;c.fillStyle=CY;c.beginPath();c.arc(M.cos(ba)*(r-4),M.sin(ba)*(r-4),3.5,0,PI*2);c.fill();
c.restore();c.fillStyle=NK;c.fillRect(cx-r*.52,cy-9,r*1.04,18);
c.strokeStyle='#d6a548';c.lineWidth=1.2;c.strokeRect(cx-r*.52,cy-9,r*1.04,18);
c.textAlign='center';tx(pad(hdg),cx,cy+4,W,F(M.max(10,R(r*.34))));
c.restore();
}
export function drawHeadingTape(c,cx,y,w,ac,brg=270){
const hdg=R(headingFromYaw(ac.yaw)),h=26,x=cx-w/2,rx=cx+((brg-hdg+540)%360-180)*4;
c.save();c.fillStyle='#14100ce6';c.strokeStyle='#d6a548';c.lineWidth=1.3;
c.beginPath();c.roundRect(x,y,w,h,5);c.fill();c.stroke();
c.fillStyle='#f8c85c';c.font=F(12.5);c.textAlign='center';c.fillText(`HDG ${pad(hdg)} · TGT ${pad(R(brg))}`,cx,y+17);
if(rx>x+6&&rx<x+w-6){c.fillStyle='#38bdf8';c.beginPath();c.arc(rx,y+h-3,3,0,PI*2);c.fill();}
c.restore();
}