import{HUD_THEME as T}from '../ui/hudThemeTokens.js';
export function drawPapiGlideSlopeHud(c,x,y,p){
c.save();c.fillStyle=T.dk;c.strokeStyle=T.bs;c.lineWidth=1.5;c.beginPath();c.roundRect(x,y,168,46,8);c.fill();c.stroke();
c.font='bold 10.5px Consolas,monospace';c.fillStyle=T.gd;c.textAlign='left';c.fillText(`PAPI ${p.angleDeg.toFixed(1)}°`,x+10,y+16);
c.fillStyle=p.status=='ON GLIDE'?T.emerald:'#f5c256';c.textAlign='right';c.fillText(p.status,x+158,y+16);
(p.lamps||['W','W','R','R']).map((l,i)=>{const w=l=='W';c.beginPath();c.arc(x+24+i*36,y+31,6.5,0,Math.PI*2);c.fillStyle=w?T.ivory:T.coral;c.fill();c.lineWidth=1.4;c.strokeStyle=w?T.bs:'#fca5a5';c.stroke();});
c.restore();
}