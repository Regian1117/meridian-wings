import{DEG_TO_RAD,headingFromYaw}from '../core/mathUtils.js';
import{drawBezel}from '../ui/hudThemeTokens.js';
const M=Math,R=M.round,PI=M.PI,D=DEG_TO_RAD,W='#f8fafc',CY='#38bdf8',F=(z,s)=>`bold ${z}px `+(s?'sans-serif':'Consolas,monospace'),pad=n=>(''+n).padStart(3,'0')+'°';
export function drawHeadingCompass(c,cx,cy,r,ac,brg=270){
const hdg=R(headingFromYaw(ac.yaw)),tx=(t,x,y,cl,sz)=>{c.fillStyle=cl;c.font=sz;c.fillText(t,x,y);};
c.save();drawBezel(c,cx,cy,r);c.save();c.translate(cx,cy);c.rotate(-hdg*D);
c.textAlign='center';c.textBaseline='middle';
for(const[d,l]of[[0,'N'],[90,'E'],[180,'S'],[270,'W']]){const a=(d-90)*D;tx(l,M.cos(a)*(r-9),M.sin(a)*(r-9),l==='N'?'#ef4444':'#cbd5e1',F(8.5,1));}
const ba=(brg-90)*D;c.fillStyle=CY;c.beginPath();c.arc(M.cos(ba)*(r-4),M.sin(ba)*(r-4),3.5,0,PI*2);c.fill();
c.restore();c.fillStyle='#040a14';c.fillRect(cx-r*.52,cy-9,r*1.04,18);
c.strokeStyle=CY;c.lineWidth=1.2;c.strokeRect(cx-r*.52,cy-9,r*1.04,18);
c.textAlign='center';tx(pad(hdg),cx,cy+4,W,F(M.max(10,R(r*.34))));c.restore();
}
export function drawHeadingTape(c,cx,y,w,ac,brg=270){
const hdg=R(headingFromYaw(ac.yaw)),h=26,x=cx-w/2;
const bx=(px,py,pw,ph,rd,f,lw)=>{c.fillStyle=f;c.strokeStyle=CY+(lw<1.2?'73':'');c.lineWidth=lw;c.beginPath();c.roundRect(px,py,pw,ph,rd);c.fill();c.stroke();};
c.save();bx(x,y,w,h,5,'#060d197a',1);
c.save();c.beginPath();c.rect(x+4,y,w-8,h);c.clip();c.textAlign='center';
for(let off=-45;off<=45;off+=15){
const d=(R((hdg+off)/15)*15%360+360)%360,tx=cx+((d-hdg+540)%360-180)*4;
if(M.abs(tx-cx)<32)continue;
c.strokeStyle='#7dd3fc';c.lineWidth=1.2;c.beginPath();c.moveTo(tx,y+18);c.lineTo(tx,y+23);c.stroke();
c.fillStyle=d===270?'#7dd3fc':W;c.font=F(10);c.fillText((''+d).padStart(3,'0'),tx,y+13.5);
}
c.fillStyle=CY;c.beginPath();c.arc(cx+((brg-hdg+540)%360-180)*4,y+h-3,3,0,PI*2);c.fill();
c.restore();bx(cx-28,y+2,56,21,3,'#040b16',1.4);
c.fillStyle=W;c.font=F(12.5);c.textAlign='center';c.fillText(pad(hdg),cx,y+16.5);c.restore();
}
