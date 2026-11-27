import{damp}from '../core/mathUtils.js';

export function createKeyboardFlightControls(st,h){
const prs=new Set(),k=(...a)=>a.some(x=>prs.has(x))?1:0;
const MP={
KeyF:'onCycleFlaps',KeyG:'onToggleGear',KeyC:'onToggleCamera',
KeyV:'onToggleHudLayer',KeyH:'onToggleHangar',KeyM:'onToggleMute',
KeyI:'onDeIce',Digit1:'onCommitRunway',Digit2:'onDivertCove',
};
const kd=e=>{
h.onUserInteract();if(e.repeat)return;
const c=e.code;prs.add(c);
if(MP[c])h[MP[c]]?.();
else if(c=='Space'){e.preventDefault();h.onSpaceAction();}
};
const ku=e=>prs.delete(e.code);
function update(dt){
const c=st.controls;
c.pitch=damp(c.pitch,(k('KeyS','ArrowDown')-k('KeyW','ArrowUp'))*.58,5.2,dt);
c.roll=damp(c.roll,(k('KeyD','ArrowRight')-k('KeyA','ArrowLeft'))*.64,5.5,dt);
c.yaw=damp(c.yaw,(k('KeyE')-k('KeyQ'))*.65,5.5,dt);
c.throttleDelta=k('ShiftLeft','ShiftRight','Equal')-k('ControlLeft','ControlRight','Minus');
c.trimDelta=k('BracketRight')-k('BracketLeft');
st.aircraft.brakes=!!k('KeyB');
}
addEventListener('keydown',kd);addEventListener('keyup',ku);
return{update,destroy(){removeEventListener('keydown',kd);removeEventListener('keyup',ku);}};
}