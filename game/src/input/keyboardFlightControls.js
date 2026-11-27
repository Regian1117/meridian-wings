import{damp}from '../core/mathUtils.js';

export function createKeyboardFlightControls(st,h){
const prs=new Set(),has=k=>prs.has(k);
const kd=e=>{
h.onUserInteract();if(e.repeat)return;
const c=e.code;prs.add(c);
if(c==='KeyF')h.onCycleFlaps();
else if(c==='KeyG')h.onToggleGear();
else if(c==='KeyC')h.onToggleCamera();
else if(c==='KeyV')h.onToggleHudLayer?.();
else if(c==='KeyH')h.onToggleHangar();
else if(c==='KeyM')h.onToggleMute();
else if(c==='KeyI')h.onDeIce?.();
else if(c==='Digit1')h.onCommitRunway?.();
else if(c==='Digit2')h.onDivertCove?.();
else if(c==='Space'){e.preventDefault();h.onSpaceAction();}
};
const ku=e=>prs.delete(e.code);
function update(dt){
const p=((has('KeyS')||has('ArrowDown')?1:0)-(has('KeyW')||has('ArrowUp')?1:0))*.58;
const r=((has('KeyD')||has('ArrowRight')?1:0)-(has('KeyA')||has('ArrowLeft')?1:0))*.64;
const y=((has('KeyE')?1:0)-(has('KeyQ')?1:0))*.65;
const th=(has('ShiftLeft')||has('ShiftRight')||has('Equal')?1:0)-(has('ControlLeft')||has('ControlRight')||has('Minus')?1:0);
st.controls.pitch=damp(st.controls.pitch,p,5.2,dt);
st.controls.roll=damp(st.controls.roll,r,5.5,dt);
st.controls.yaw=damp(st.controls.yaw,y,5.5,dt);
st.controls.throttleDelta=th;
st.controls.trimDelta=(has('BracketRight')?1:0)-(has('BracketLeft')?1:0);
st.aircraft.brakes=has('KeyB');
}
addEventListener('keydown',kd);addEventListener('keyup',ku);
return{update,destroy(){removeEventListener('keydown',kd);removeEventListener('keyup',ku);}};
}
