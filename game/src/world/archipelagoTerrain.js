import * as THREE from '../../vendor/three.module.min.js';
import {createRng} from '../core/rng.js';
import {clamp,smoothstep} from '../core/mathUtils.js';

export function createArchipelagoTerrain(scene,tex,seed=1){
  const {PlaneGeometry:PG,BufferAttribute:BA,Mesh,InstancedMesh:IM,MeshStandardMaterial:SM,MeshBasicMaterial:BM,CylinderGeometry:CG,ConeGeometry:CN,IcosahedronGeometry:IG,DodecahedronGeometry:DG,BoxGeometry:BG,Object3D,Color}=THREE;
  const rng=createRng(seed+17),std=(c,r=.86)=>new SM({color:c,roughness:r});
  const ISLETS=[[-340,290,74,62,26],[-45,340,62,54,18],[425,385,52,46,28],[-620,185,86,70,38],[-860,290,68,58,46],[-790,-25,78,64,30],[-690,-540,66,56,32],[-240,-760,88,72,34],[260,-680,72,60,26],[760,-420,92,76,42],[880,-85,64,54,22],[920,260,82,68,48]];
  const h0=(x,z,cx,cz,rx,rz,a,o=3)=>{const d=Math.hypot((x-cx)/rx,(z-cz)/rz);return d<1.25?(1-smoothstep(.58,1.12,d))*(a+rng.fbm2D(x*.004,z*.004,o)*a):-4;};
  function sampleHeight(x,z){
    const rm=(1-smoothstep(318,342,x))*smoothstep(-408,-378,x)*(1-smoothstep(22,34,z))*smoothstep(-66,-50,z);
    const cove=(1-smoothstep(.35,1.08,Math.hypot(x/240,(z-52)/52)))*3.2;
    let h=Math.max(h0(x,z,-100,-150,430,165,18),h0(x,z,-25,-18,360,52,8,2),h0(x,z,-120,-390,480,220,14),h0(x,z,420,-350,220,180,11,2),h0(x,z,640,235,130,120,22,2),cove);
    for(const[ix,iz,rx,rz,a]of ISLETS)h=Math.max(h,h0(x,z,ix,iz,rx,rz,a,2));
    return clamp(rm>.05?h*(1-rm)+14*rm:h,-4,180);
  }
  const geo=new PG(2800,2800,144,144);geo.rotateX(-Math.PI/2);
  const pos=geo.attributes.position,col=new Float32Array(pos.count*3);
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i),y=sampleHeight(x,z),n=rng.fbm2D(x*.009,z*.009,2),sl=Math.hypot(sampleHeight(x+8,z)-y,sampleHeight(x,z+8)-y)/8,sh=1-Math.min(.25,sl*.4);
    const beach=x>=-260&&x<=260&&z>=26&&z<=96&&y>.25&&y<5.2;
    pos.setY(i,y);
    const c=beach?[.92,.83,.64]:(sl>.36||y>26)?[.4+n*.1,.41+n*.08,.43+n*.06]:y>4?(n>.18?[.32*sh,.46*sh,.2]:n>-.08?[.38*sh,.44*sh,.22]:[.16,.3,.18]):y>.35?[.84,.76,.59]:[.1,.29,.36];
    col[i*3]=c[0];col[i*3+1]=c[1];col[i*3+2]=c[2];
  }
  geo.setAttribute('color',new BA(col,3));geo.computeVertexNormals();
  const msh=new Mesh(geo,new SM({vertexColors:true,map:tex.terrain,roughness:.92}));msh.receiveShadow=true;scene.add(msh);
  const d=new Object3D(),clr=new Color();d.rotation.order='YXZ';
  const put=(im,i,x,y,z,sx=1,sy=sx,sz=sx,rx=0,ry=0)=>{d.position.set(x,y,z);d.scale.set(sx,sy,sz);d.rotation.set(rx,ry,0);d.updateMatrix();im.setMatrixAt(i,d.matrix);};
  const NP=124,NB=85,NS=140,NC=36,NU=26,NL=44;
  const pTr=new IM(new CG(.38,.58,5,6),std(0x423026),NP),p1=new IM(new CN(3.6,5.5,7),std(0x1b3622),NP),p2=new IM(new CN(2.7,5.2,7),std(0x224229),NP),p3=new IM(new CN(1.7,4.6,7),std(0x294f30),NP);
  const bTr=new IM(new CG(.35,.52,4.4,6),std(0x4b382a),NB),b1=new IM(new IG(2.8,1),std(0x3c6628),NB),b2=new IM(new IG(2.1,1),std(0x4e7a30),NB);
  const shr=new IM(new DG(1.4,0),new SM({roughness:.9}),NS),wal=new IM(new BG(6.8,5.2,8.4),new SM({roughness:.75}),NC);
  const rfs=new IM(new CG(4,4,8.8,3),new SM({roughness:.7}),NC),win=new IM(new BG(7,1.4,5.6),new BM({color:0xffd584}),NC);
  const uPol=new IM(new CG(.1,.12,3.2,5),std(0xe2e8f0),NU),uCap=new IM(new CN(2.3,.85,8),new SM({roughness:.6}),NU);
  const lBas=new IM(new BG(1,.35,2.3),new SM({roughness:.55}),NL),lBck=new IM(new BG(1,.55,.65),new SM({roughness:.55}),NL);
  let pi=0,bi=0,si=0,ci=0,ui=0,li=0,t=0;
  const addPine=(x,h,z,s,ry)=>{[[pTr,2.2],[p1,5],[p2,7.6],[p3,10]].forEach(([im,oy])=>put(im,pi,x,h+oy*s,z,s,s,s,0,ry));pi++;};
  const addBrd=(x,h,z,s,ry)=>{put(bTr,bi,x,h+2*s,z,s,s,s,0,ry);put(b1,bi,x,h+5.2*s,z,s*1.15,s*.85,s*1.1,0,ry);put(b2,bi++,x+1.1*s,h+6.4*s,z-.7*s,s*.85,s*.75,s*.85,0,ry);};
  while((pi<110||bi<75)&&t++<2200){
    const x=rng.range(-560,740),z=rng.range(-300,290);
    if(x>-405&&x<348&&z>-115&&z<80)continue;
    const h=sampleHeight(x,z),g=rng.fbm2D(x*.012,z*.012,2);
    if(h>5&&h<42&&g>-.02){
      const s=rng.range(.75,1.45),ry=rng.range(0,6.2);
      if(pi<110&&(g<.22||bi>=75))addPine(x,h,z,s,ry);else if(bi<75)addBrd(x,h,z,s,ry);
    }
  }
  const bigIs=ISLETS.filter((q)=>q[2]>=68);
  for(t=0;(pi<NP||bi<NB)&&t++<90;){
    const[ix,iz,rx,rz]=bigIs[t%bigIs.length],x=ix+rng.range(-rx*.45,rx*.45),z=iz+rng.range(-rz*.45,rz*.45),h=sampleHeight(x,z),s=rng.range(.55,.95),ry=rng.range(0,6.2);
    if(h>5){if(pi<NP&&(t%2||bi>=NB))addPine(x,h,z,s,ry);else if(bi<NB)addBrd(x,h,z,s,ry);}
  }
  for(t=0;si<NS&&t++<1500;){
    const x=rng.range(-540,720),z=rng.range(-280,280),h=sampleHeight(x,z),s=rng.range(.7,1.5);
    if(!(x>-400&&x<345&&z>-108&&z<78)&&h>4.2&&h<28){
      put(shr,si,x,h+.4*s,z,s*1.4,s*.55,s*1.2,0,rng.range(0,6.2));clr.setHex([0x2f5229,0x4d6b2d,0x3a6128][si%3]);shr.setColorAt(si++,clr);
    }
  }
  for(t=0;ci<NC&&t++<1600;){
    const hl=ci>=30,x=hl?rng.range(560,690):rng.range(-360,140),z=hl?rng.range(185,265):rng.range(-230,-98);
    if(!hl&&x>-200&&x<110&&z>-105)continue;
    const h=sampleHeight(x,z),sl=Math.hypot(sampleHeight(x+6,z)-h,sampleHeight(x,z+6)-h)/6;
    if(h>6&&h<28&&sl<.35){
      const ry=rng.range(-.4,.4)+(ci%2)*1.57;
      put(wal,ci,x,h+2.5,z,1,1,1,0,ry);put(win,ci,x,h+2.5,z,1,1,1,0,ry);clr.setHex([0xf2e8d5,0xe2d9c8,0xe8d5b7][ci%3]);wal.setColorAt(ci,clr);
      put(rfs,ci,x,h+6.4,z,1,1,1,-Math.PI/2,ry);clr.setHex(ci%3===0?0x334155:0xb85233);rfs.setColorAt(ci++,clr);
    }
  }
  for(t=0;(ui<NU||li<NL)&&t++<900;){
    const x=rng.range(-210,220),z=rng.range(34,74),h=sampleHeight(x,z);
    if(h>.55&&h<3.8){
      if(ui<NU&&t%2){put(uPol,ui,x,h+1.6,z);put(uCap,ui,x,h+3.1,z);clr.setHex([0xff6b57,0xfacc15,0x38bdf8,0x34d399][ui%4]);uCap.setColorAt(ui++,clr);}
      else if(li<NL){put(lBas,li,x,h+.3,z);put(lBck,li,x,h+.62,z-.75,1,1,1,-.45,0);clr.setHex(li%2?0xc89b6e:0xf8fafc);lBas.setColorAt(li,clr);lBck.setColorAt(li++,clr);}
    }
  }
  pTr.count=p1.count=p2.count=p3.count=pi;bTr.count=b1.count=b2.count=bi;shr.count=si;wal.count=rfs.count=win.count=ci;uPol.count=uCap.count=ui;lBas.count=lBck.count=li;
  scene.add(pTr,p1,p2,p3,bTr,b1,b2,shr,wal,rfs,win,uPol,uCap,lBas,lBck);
  return {sampleHeight};
}
