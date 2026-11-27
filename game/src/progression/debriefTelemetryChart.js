export function drawDebriefTelemetryChart(cv,hist){
if(!cv)return;
const c=cv.getContext('2d');if(!c)return;
const M=Math,w=cv.width,h=cv.height;c.clearRect(0,0,w,h);c.fillStyle='#081221';c.fillRect(0,0,w,h);
const pts=hist&&hist.length>=2?hist:[
{altFt:420,idealAltFt:400},{altFt:330,idealAltFt:310},{altFt:245,idealAltFt:225},
{altFt:148,idealAltFt:145},{altFt:72,idealAltFt:78},{altFt:46,idealAltFt:46},
];
const pL=30,pR=8,pT=13,pW=w-pL-pR,pH=h-pT-12,maxA=M.max(450,...pts.map(p=>M.max(p.altFt,p.idealAltFt)));
c.strokeStyle='#94a3b833';c.lineWidth=1;
for(let i=0;i<3;i++){const gy=pT+pH*i/2;c.beginPath();c.moveTo(pL,gy);c.lineTo(w-pR,gy);c.stroke();}
const mx=i=>pL+i/(pts.length-1)*pW,my=a=>pT+pH-M.max(0,a)/maxA*pH;
const pl=(k,cl,lw)=>{c.strokeStyle=cl;c.lineWidth=lw;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(mx(i),my(p[k])):c.moveTo(mx(i),my(p[k])));c.stroke();};
c.save();c.setLineDash([5,4]);pl('idealAltFt','#38bdf8',1.6);c.restore();
pl('altFt','#f59e0b',2.6);
c.fillStyle='#34d399';c.beginPath();c.arc(mx(pts.length-1),my(pts[pts.length-1].altFt),4.2,0,M.PI*2);c.fill();
c.fillStyle='#e2e8f0';c.font='bold 9.5px Consolas,monospace';
c.fillText(`${M.round(maxA)}FT`,3,pT+7);
c.fillText('RWY',3,h-4);
c.fillStyle='#7dd3fc';
c.fillText('-- 4° PAPI',w-128,10);
c.fillStyle='#fbbf24';c.fillText('— FLOWN',w-58,10);
}
