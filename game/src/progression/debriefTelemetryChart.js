import{HUD_THEME as T}from '../ui/hudThemeTokens.js';
export function drawDebriefTelemetryChart(cv,hist,peakG=1.1){
const c=cv?.getContext('2d');if(!c)return;
const M=Math,w=cv.width,h=cv.height,pts=hist?.length>=2?hist:[{altFt:420,idealAltFt:400},{altFt:330,idealAltFt:310},{altFt:245,idealAltFt:225},{altFt:148,idealAltFt:145},{altFt:72,idealAltFt:78},{altFt:46,idealAltFt:46}],pL=42,pR=10,pT=22,pW=w-pL-pR,pH=h-pT-14,maxA=M.max(450,...pts.map(p=>M.max(p.altFt,p.idealAltFt))),mx=i=>pL+i/(pts.length-1)*pW,my=a=>pT+pH-M.max(0,a)/maxA*pH,pl=(k,cl,lw)=>{c.strokeStyle=cl;c.lineWidth=lw;c.beginPath();pts.map((p,i)=>i?c.lineTo(mx(i),my(p[k])):c.moveTo(mx(i),my(p[k])));c.stroke();};
c.fillStyle='#100d0a';c.fillRect(0,0,w,h);c.strokeStyle='#d6a54840';c.lineWidth=1;
for(let i=0;i<3;i++){const gy=pT+pH*i/2;c.beginPath();c.moveTo(pL,gy);c.lineTo(w-pR,gy);c.stroke();}
c.save();c.setLineDash([7,5]);pl('idealAltFt','#7dd3fc',3.8);c.restore();pl('altFt','#f59e0b',4.6);
c.fillStyle=T.emerald;c.beginPath();c.arc(mx(pts.length-1),my(pts[pts.length-1].altFt),5.5,0,M.PI*2);c.fill();
c.fillStyle=T.ik;c.font='bold 12px Consolas,monospace';c.fillText(`${M.round(maxA)} FT · G ${(+peakG||1.1).toFixed(1)}`,8,14);c.fillText('RWY',8,h-6);
c.fillStyle='#7dd3fc';c.fillText('-- 4° PAPI',w-164,14);c.fillStyle=T.gd;c.fillText('— FLOWN',w-74,14);
}