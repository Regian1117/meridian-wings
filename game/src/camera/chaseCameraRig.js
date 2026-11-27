import{clamp,damp}from '../core/mathUtils.js';

export function createChaseCameraRig(){
const M=Math,S=M.sin,C=M.cos,pos={x:1000,y:120,z:40},tgt={x:950,y:112,z:32};
function update(cam,ac,sk,dt,imm=false){
const fX=-S(ac.yaw),fZ=-C(ac.yaw),rX=C(ac.yaw),rZ=-S(ac.yaw),sp=S(ac.pitch);
const d=14.4+clamp(ac.airspeed-45,0,40)*.08;
const dX=ac.x-fX*d-rX*2.45+sk.x*.4,dY=ac.y+3.65-sp*2.5+sk.y*.4,dZ=ac.z-fZ*d-rZ*2.45;
const lX=ac.x+fX*38,lY=ac.y+.4+sp*14,lZ=ac.z+fZ*38;
if(imm){
pos.x=dX;pos.y=dY;pos.z=dZ;tgt.x=lX;tgt.y=lY;tgt.z=lZ;
}else{
pos.x=damp(pos.x,dX,6.5,dt);pos.y=damp(pos.y,dY,5.5,dt);pos.z=damp(pos.z,dZ,6.5,dt);
tgt.x=damp(tgt.x,lX,9,dt);tgt.y=damp(tgt.y,lY,9,dt);tgt.z=damp(tgt.z,lZ,9,dt);
}
cam.fov=damp(cam.fov,54+clamp(ac.airspeed-40,0,45)*.14,4,dt);
cam.updateProjectionMatrix();
cam.position.set(pos.x,pos.y,pos.z);
cam.lookAt(tgt.x,tgt.y,tgt.z);
}
return{
update,
};
}
