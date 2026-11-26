export const HUD_THEME={
glassBg:'rgba(7,14,28,0.85)',glassBorder:'rgba(148,163,184,0.38)',
amber:'#f59e0b',amberLight:'#fde68a',cyan:'#38bdf8',cyanLight:'#bae6fd',
coral:'#ef4444',emerald:'#34d399',ivory:'#f8fafc',muted:'#94a3b8',
};

export function drawBezel(ctx,cx,cy,r){
ctx.beginPath();ctx.arc(cx,cy,r+2.6,0,Math.PI*2);ctx.fillStyle='#475569';ctx.fill();
ctx.lineWidth=1.1;ctx.strokeStyle='#64748b';ctx.stroke();
ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fillStyle='#07101e';ctx.fill();
ctx.lineWidth=1.4;ctx.strokeStyle='#94a3b8';ctx.stroke();
for(let i=0;i<12;i++){
const a=i*Math.PI/6,mj=i%3===0,cs=Math.cos(a),sn=Math.sin(a),ri=r-(mj?5.5:3.8),ro=r-1.5;
ctx.beginPath();ctx.moveTo(cx+cs*ri,cy+sn*ri);ctx.lineTo(cx+cs*ro,cy+sn*ro);
ctx.strokeStyle=mj?'#cbd5e1':'#64748b';ctx.lineWidth=mj?1.5:.9;ctx.stroke();
}
}
export function drawGlassPill(ctx,x,y,w,h,r=7,stroke=HUD_THEME.glassBorder){
ctx.fillStyle=HUD_THEME.glassBg;ctx.strokeStyle=stroke;ctx.lineWidth=1.2;
ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();ctx.stroke();
}
export function drawGaugeNeedle(ctx,cx,cy,ang,len,color,width=2.4){
ctx.strokeStyle=color;ctx.lineWidth=width;
ctx.beginPath();ctx.moveTo(cx,cy);
ctx.lineTo(cx+Math.cos(ang)*len,cy+Math.sin(ang)*len);
ctx.stroke();
ctx.fillStyle='#f8fafc';
ctx.beginPath();ctx.arc(cx,cy,2.4,0,Math.PI*2);ctx.fill();
}
export function statusColor(v,warn=30,danger=15){
return v<=danger?HUD_THEME.coral:v<=warn?HUD_THEME.amber:HUD_THEME.emerald;
}