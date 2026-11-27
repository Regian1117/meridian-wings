import{metersToFeet}from '../core/mathUtils.js';
export function getActiveCautions(st){
const ac=st.aircraft,wt=st.weather||{},w='warn',d='danger',f=(key,lit,level=d)=>({key,lit,level});
return[f('STALL',ac.stalling),f('LOW FUEL',ac.fuel<=18),f('OVER G',ac.gLoad>1.5,w),f('SHEAR',(wt.windShear??0)>=3.2||(wt.crosswindKt??0)>=14,w),f('SQUALL',(wt.squallIntensity??0)>.1,w),f('DMG',ac.airframe<88)];
}
export function drawCautionAnnunciator(c,cx,y,st){
const act=getActiveCautions(st).filter(t=>t.lit&&t.level=='danger');if(!act.length)return;
c.save();c.lineWidth=1.3;c.font='bold 10.5px Consolas,monospace';c.textAlign='center';
act.slice(0,2).map((t,i)=>{const py=y+i*24;c.fillStyle='#b91c1ce6';c.strokeStyle='#fca5a5';c.beginPath();c.roundRect(cx-58,py,116,20,5);c.fill();c.stroke();c.fillStyle='#fff';c.fillText(t.key,cx,py+14);});
c.restore();
}
export function drawAnnunciatorGrid(c,x,y,st){drawCautionAnnunciator(c,x+90,y,st);if(!st.aircraft.gearDown&&metersToFeet(st.aircraft.y)<300){c.fillStyle='#fbbf24';c.fillText('CHECK GEAR [G]',x,y+54);}}