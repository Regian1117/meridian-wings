import*as T from '../../vendor/three.module.min.js';

export function createTimeOfDayLighting(scene){
const hemi=new T.HemisphereLight(0xffd2ad,0x164a52,1.38),sun=new T.DirectionalLight(0xffad72,2.8),rim=new T.DirectionalLight(0x6ec2d8,.95);
sun.position.set(-560,112,-50);sun.castShadow=!0;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.near=20;sun.shadow.camera.far=1100;
Object.assign(sun.shadow.camera,{left:-300,right:300,top:300,bottom:-300});rim.position.set(340,140,-290);
scene.add(hemi,sun,rim);scene.fog=new T.FogExp2(0xefb598,.00037);
const mk=([skyTop,skyMid,skyHorizon,sc,si,hs,hg,hi,fc,fd,emissiveBoost])=>({skyTop,skyMid,skyHorizon,sc,si,hs,hg,hi,fc,fd,emissiveBoost}),P={
golden:mk([0x1a3b64,0x5c85a6,0xff9e74,0xffad72,2.8,0xffd2ad,0x164a52,1.38,0xefb598,.00037,.16]),
twilight:mk([0x3564a8,0x8cb4e6,0xffd294,0xffcc88,2.55,0xa4c8f2,0x3c5e82,2.35,0x86a4cc,.00028,.55]),
squall:mk([0x4b7094,0x82a6c7,0xd8eaf6,0xedf7ff,2.55,0xb4d8ff,0x264256,2.28,0x9bb7cc,.00039,.52]),
};
return{sun,hemi,applyPreset(m){const p=P[m]||P.golden,g=m=='golden';sun.color.setHex(p.sc);sun.intensity=p.si;sun.position.set(g?-560:-520,g?112:95,g?-50:-360);hemi.color.setHex(p.hs);hemi.groundColor.setHex(p.hg);hemi.intensity=p.hi;scene.fog.color.setHex(p.fc);scene.fog.density=p.fd;return p;}};
}