import*as THREE from '../../vendor/three.module.min.js';

export function createTimeOfDayLighting(scene){
const hemi=new THREE.HemisphereLight(0xfbe0c4,0x253b4d,1.1);
const sun=new THREE.DirectionalLight(0xffe0b5,2.2);
sun.position.set(-560,130,-50);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
sun.shadow.camera.near=20;sun.shadow.camera.far=1100;
Object.assign(sun.shadow.camera,{left:-300,right:300,top:300,bottom:-300});
const rim=new THREE.DirectionalLight(0x88adc7,.6);rim.position.set(320,150,-280);
scene.add(hemi,sun,rim);scene.fog=new THREE.FogExp2(0xe8bc94,.00039);
const P={
golden:{skyTop:0x244d7a,skyMid:0x769db8,skyHorizon:0xf6c496,sc:0xffe0b5,si:2.2,hs:0xfbe0c4,hg:0x253b4d,hi:1.1,fc:0xe8bc94,fd:.00039,emissiveBoost:.08},
twilight:{skyTop:0x3564a8,skyMid:0x8cb4e6,skyHorizon:0xffc885,sc:0xffc47e,si:2.25,hs:0x9ac0ee,hg:0x385878,hi:2.05,fc:0x86a4cc,fd:.00029,emissiveBoost:.55},
squall:{skyTop:0x486d90,skyMid:0x7c9fc0,skyHorizon:0xc2d5e4,sc:0xdbeafe,si:2.00,hs:0x93c5fd,hg:0x1e293b,hi:1.78,fc:0x8ea9bf,fd:.00046,emissiveBoost:.45},
};
return{
sun,
hemi,
applyPreset(m){
const p=P[m]||P.golden,g=m==='golden';
sun.color.setHex(p.sc);sun.intensity=p.si;
sun.position.set(g?-560:-520,g?130:95,g?-50:-360);
hemi.color.setHex(p.hs);hemi.groundColor.setHex(p.hg);hemi.intensity=p.hi;
scene.fog.color.setHex(p.fc);scene.fog.density=p.fd;
return p;
},
};
}