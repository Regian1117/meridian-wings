export function createRng(seed=1){
const M=Math,F=M.floor;let s=Number(seed)>>>0||1;
const next=()=>{
s=s+0x6d2b79f5>>>0;
let t=M.imul(s^s>>>15,1|s);
t=t+M.imul(t^t>>>7,61|t)^t;
return((t^t>>>14)>>>0)/4294967296;
};
const range=(mn,mx)=>mn+(mx-mn)*next();
const int=(mn,mx)=>F(range(mn,mx+1)),pick=a=>a[F(next()*a.length)];
const h2=(x,z)=>{const h=M.sin(x*127.1+z*311.7+seed%97*19.3)*43758.5453123;return h-F(h);};
const noise2D=(x,z)=>{
const ix=F(x),iz=F(z),fx=x-ix,fz=z-iz;
const ux=fx*fx*(3-2*fx),uz=fz*fz*(3-2*fz);
const a=h2(ix,iz),b=h2(ix+1,iz),c=h2(ix,iz+1),d=h2(ix+1,iz+1);
return a+(b-a)*ux+(c-a)*uz+(a-b-c+d)*ux*uz;
};
const fbm2D=(x,z,oct=4)=>{
let v=0,a=.5,f=1;
for(let i=0;i<oct;i++){v+=a*noise2D(x*f,z*f);f*=2.03;a*=.5;}
return v;
};
return{
seed:s,next,range,int,pick,noise2D,fbm2D,
};
}
