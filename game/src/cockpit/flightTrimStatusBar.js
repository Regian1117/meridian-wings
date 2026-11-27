import{HUD_THEME as T}from '../ui/hudThemeTokens.js';
export function drawFlightTrimStatusBar(c,w,h,st,papi){
const M=Math,ac=st.aircraft,bh=34,y=h-bh-10,bw=M.min(820,w-32),x=(w-bw)/2,items=[`FLIGHT TRIM  AoA ${ac.aoaDeg.toFixed(1)}°  ${ac.gLoad.toFixed(1)}G`,`PAPI GLIDE  ${papi.lamps.join('')} · ${papi.status}`,`FLAPS ${M.round(ac.flapsDeg)}° · GEAR ${ac.gearDown?'DN':'UP'}`,`SORTIE  ${st.mission.passedRings}/${st.mission.totalRings} GATES`],sw=bw/items.length;
c.save();c.fillStyle=T.dk;c.strokeStyle=T.bs;c.lineWidth=1.5;c.beginPath();c.roundRect(x,y,bw,bh,8);c.fill();c.stroke();
c.font='bold 12px Consolas,monospace';c.textBaseline='middle';c.textAlign='center';
items.map((t,i)=>{c.fillStyle=i==1?T.emerald:i==3?T.gd:'#f4ecda';c.fillText(t,x+sw*(i+.5),y+bh/2);});
c.restore();
}
