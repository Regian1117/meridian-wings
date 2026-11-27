import{clamp}from '../core/mathUtils.js';
const M=Math,on=(t,e,f)=>t.addEventListener(e,f);
export function createMouseYokeController(cv,st,onInt){
let drag=false;const ct=st.controls,dz=v=>M.abs(v)<.08?0:(v-M.sign(v)*.08)/.92;
function apply(e){
const r=cv.getBoundingClientRect();
if(r.width<10||r.height<10)return;
const nx=(e.clientX-r.left)/r.width*2-1,ny=(e.clientY-r.top)/r.height*2-1;
ct.mouseRoll=clamp(dz(nx)*.46,-.7,.7);
ct.mousePitch=clamp(-dz(ny)*.4,-.65,.65);
}
on(cv,'pointerdown',e=>{
onInt();if(e.button)return;
drag=ct.mouseYokeActive=true;apply(e);
});
on(window,'pointermove',e=>{
if(drag)apply(e);
});
on(window,'pointerup',()=>{
drag=ct.mouseYokeActive=false;
ct.mouseRoll=ct.mousePitch=0;
});
return{
isDragging:()=>drag,
};
}
