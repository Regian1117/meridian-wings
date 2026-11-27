import*as T from '../../vendor/three.module.min.js';

export function createTimeOfDayLighting(scene){
const hemi=new T.HemisphereLight(0xfbe0c4,0x253b4d,1.1),sun=new T.DirectionalLight(0xffe0b5,2.2);
sun.position.set(-560,130,-50);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
sun.shadow.camera.near=20;sun.shadow.camera.far=1100;
Object.assign(sun.shadow.camera,{left:-300,right:300,top:300,bottom:-300});
const rim=new T.DirectionalLight(0x88adc7,.6);rim.position.set(320,150,-280);
scene.add(hemi,sun,rim);scene.fog=new T.FogExp2(0xe8bc94,.00039);
const P={
golden:{skyTop:0x244d7a,skyMid:0x769db8,skyHorizon:0xf6c496,sc:0xffe0b5,si:2.2,hs:0xfbe0c4,hg:0x253b4d,hi:1.1,fc:0xe8bc94,fd:.00039,emissiveBoost:.08},
twilight:{skyTop:0x3564a8,skyMid:0x8cb4e6,skyHorizon:0xffd294,sc:0xffcc88,si:2.55,hs:0xa4c8f2,hg:0x3c5e82,hi:2.35,fc:0x86a4cc,fd:.00028,emissiveBoost:.55},
squall:{skyTop:0x4b7094,skyMid:0x82a6c7,skyHorizon:0xcce0ef,sc:0xe0f2fe,si:2.30,hs:0x9acaff,hg:0x233349,hi:2.05,fc:0x93aec4,fd:.00043,emissiveBoost:.45},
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
