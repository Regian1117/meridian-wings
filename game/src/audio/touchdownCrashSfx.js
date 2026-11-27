export function createTouchdownCrashSfx(aud,ev){
const TR='triangle';
function pt(f0,f1,dur,type='sine',vol=.16){
const c=aud.getContext(),m=aud.getMaster();if(!c||!m)return;
const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;
o.type=type;o.frequency.setValueAtTime(f0,t);
o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
g.gain.setValueAtTime(vol,t);
g.gain.exponentialRampToValueAtTime(.001,t+dur);
o.connect(g);g.connect(m);o.start();o.stop(t+dur+.02);
}
ev.on('ring:passed',({isFinal})=>{
if(isFinal){
pt(660,759,.14,TR,.12);
setTimeout(()=>pt(990,1089,.18,TR,.12),75);
}else pt(520,780,.2,TR,.13);
});
ev.on('aircraft:flaps',()=>pt(160,110,.16,'sawtooth',.08));
ev.on('aircraft:gear',()=>pt(130,85,.26,'square',.09));
ev.on('flight:touchdown',()=>pt(440,210,.18,TR,.15));
ev.on('flight:crash',()=>pt(180,38,.45,'sawtooth',.24));
return{
playTone:pt,
};
}
