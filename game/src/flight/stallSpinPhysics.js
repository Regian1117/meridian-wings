import{clamp,damp}from '../core/mathUtils.js';
const M=Math;
export function stepDeepStallSpinAndBuffet(ac,el,dt,ev){
const f=ac.flapsDeg/30,sAoa=19+f*2.5,minS=21-f*3.5,was=ac.stalling,air=!ac.onGround;
ac.stalling=air&&(ac.aoaDeg>sAoa&&ac.airspeed<48||ac.airspeed<minS);
const onset=clamp((ac.aoaDeg-(sAoa-2.5))/5.5,0,1),buf=air&&ac.aoaDeg>sAoa*.85&&!ac.stalling;
if(buf&&!ac._bufOn)ev?.emit?.('stall:buffet',{aoaDeg:ac.aoaDeg,stallSpeedKt:ac.stallSpeedKt||52});
ac._bufOn=buf;
ac.buffet=damp(ac.buffet,ac.stalling?M.max(.55,onset):air?onset*.25:0,8,dt);
if(ac.stalling){
const dir=ac.slipBall>=0?1:-1;
ac.pitch-=.18*dt;
ac.roll=clamp(ac.roll+dir*.14*M.sin(el*4.2+.5)*dt,-.95,.95);
if(!was)ev.emit('stall:start',{aoaDeg:ac.aoaDeg,airspeed:ac.airspeed});
}else if(was){
ev.emit('stall:recover',{});
}
return{
stalling:ac.stalling,
buffet:ac.buffet,
};
}
export{stepDeepStallSpinAndBuffet as stepStallSpinPhysics};
