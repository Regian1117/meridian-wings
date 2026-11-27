export const HUD_THEME={
p:'rgba(22,17,14,.89)',p2:'#241b15',br:'#d6a548',bs:'#d6a548',es:'rgba(44,31,18,.96)',dk:'rgba(20,16,12,.92)',
gd:'#f8c85c',ik:'#f8f1e3',mt:'#d6c7ad',em:'#6ee7b7',am:'#fdba74',rd:'#fca5a5',tr:'#3a2d22',
bg:'#5c1a12',fg:'#124a30',amber:'#f59e0b',cyan:'#38bdf8',coral:'#ef4444',emerald:'#34d399',ivory:'#f8f1e3',pay:'#fde047',
};
const M=Math,PI=M.PI,T=HUD_THEME,ac=(c,x,y,r,f,st,lw)=>{
c.beginPath();c.arc(x,y,r,0,PI*2);if(f){c.fillStyle=f;c.fill();}if(st){c.strokeStyle=st;c.lineWidth=lw;c.stroke();}
};
export function drawParchmentCard(c,x,y,w,h,hdr,r=7,hh=22){
c.fillStyle=T.p;c.strokeStyle=T.bs;c.lineWidth=1.6;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();c.stroke();
if(!hdr)return;
c.fillStyle=T.es;c.beginPath();c.roundRect(x+1,y+1,w-2,hh,[r-1,r-1,0,0]);c.fill();
c.fillStyle=T.bs;c.fillRect(x+1,y+hh,w-2,1.2);
c.fillStyle=T.gd;c.font='bold 11px Consolas,monospace';c.textAlign='left';c.fillText(hdr,x+10,y+hh-6.5);
}
export function drawBezel(c,cx,cy,r){
ac(c,cx,cy,r+2.8,'#463822',T.bs,1.4);ac(c,cx,cy,r,'#f7f0e0',T.bs,1.4);
for(let i=0;i<12;i++){
const a=i*PI/6,mj=!(i%3),cs=M.cos(a),sn=M.sin(a),ri=r-(mj?5.5:3.8),ro=r-1.5;
c.beginPath();c.moveTo(cx+cs*ri,cy+sn*ri);c.lineTo(cx+cs*ro,cy+sn*ro);
c.strokeStyle=mj?'#0f172a':'#475569';c.lineWidth=mj?1.6:1;c.stroke();
}
}
export function drawGlassPill(c,x,y,w,h,r=7){c.beginPath();c.roundRect(x,y,w,h,r);c.fill();c.stroke();}
export function drawGaugeNeedle(c,cx,cy,ang,len,col='#b91c1c',w=2.4){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+M.cos(ang)*len,cy+M.sin(ang)*len);c.stroke();ac(c,cx,cy,3,'#0f172a',T.bs,1.2);}
export function statusColor(v,w=30,d=15){return v<=d?T.coral:v<=w?T.amber:T.emerald;}