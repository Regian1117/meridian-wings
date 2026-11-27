export const HUD_THEME={
amber:'#f59e0b',
cyan:'#38bdf8',
coral:'#ef4444',
emerald:'#34d399',
ivory:'#f8fafc',
};
const M=Math,PI=M.PI,ac=(c,x,y,r,f,st,lw)=>{
c.beginPath();c.arc(x,y,r,0,PI*2);
if(f){c.fillStyle=f;c.fill();}
if(st){c.strokeStyle=st;c.lineWidth=lw;c.stroke();}
};
export function drawBezel(c,cx,cy,r){
ac(c,cx,cy,r+2.6,'#475569','#64748b',1.1);
ac(c,cx,cy,r,'#07101e','#94a3b8',1.4);
for(let i=0;i<12;i++){
const a=i*PI/6,mj=!(i%3),cs=M.cos(a),sn=M.sin(a),ri=r-(mj?5.5:3.8),ro=r-1.5;
c.beginPath();c.moveTo(cx+cs*ri,cy+sn*ri);c.lineTo(cx+cs*ro,cy+sn*ro);
c.strokeStyle=mj?'#cbd5e1':'#64748b';c.lineWidth=mj?1.5:.9;c.stroke();
}
}
export function drawGlassPill(c,x,y,w,h,r=7){c.beginPath();c.roundRect(x,y,w,h,r);c.fill();c.stroke();}
export function drawGaugeNeedle(c,cx,cy,ang,len,color,width=2.4){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+M.cos(ang)*len,cy+M.sin(ang)*len);c.stroke();ac(c,cx,cy,2.4,'#f8fafc');}
export function statusColor(v,w=30,d=15){return v<=d?HUD_THEME.coral:v<=w?HUD_THEME.amber:HUD_THEME.emerald;}
