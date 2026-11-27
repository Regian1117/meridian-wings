import{clamp as cl,metersToFeet as m2f,mpsToKnots as m2k}from '../core/mathUtils.js';
import{HUD_THEME as T,drawParchmentCard as pC}from './hudThemeTokens.js';
import{drawCockpitDeckOverlay as cK}from './cockpitDeckOverlay.js';
import{drawPapiGlideSlopeHud as pP}from '../cockpit/papiGlideSlopeHud.js';
import{drawFlightTrimStatusBar as fT}from '../cockpit/flightTrimStatusBar.js';
import{drawAirspeedDial as aS,drawAirspeedTape as aT}from '../cockpit/airspeedTape.js';
import{drawAltitudeTape as lP,drawAltitudeVsiDial as aL,drawVsiGDial as vG}from '../cockpit/altitudeVsiTape.js';
import{drawHeadingCompass as hC,drawHeadingTape as hT}from '../cockpit/headingCompassBug.js';
import{drawAttitudeHorizon as aH,drawHudPitchReticle as pR}from '../cockpit/attitudeHorizonGauge.js';
import{drawFuelRpmDial as fR}from '../cockpit/engineFuelCluster.js';
import{drawPressuresCard as pD}from '../cockpit/damageIntegrityPanel.js';
import{drawCautionAnnunciator as cA}from '../cockpit/cautionAnnunciator.js';
import{drawTacticalMiniRadar as tR}from '../cockpit/tacticalMiniRadar.js';
const F=(z,b=0)=>`bold ${z}px `+(b?'sans-serif':'Consolas,monospace'),M=Math,R=M.round,MN=M.min,MX=M.max,fmt=e=>`${e/60|0}:${(''+e%60).padStart(2,'0')}`,DL=['AIRSPEED','ATTITUDE','ALTIMETER','HEADING','VERT SPD','ENGINE'];
export function drawHud(c,w,h,s,rI,p){
c.clearRect(0,0,w,h);if(/han|deb/.test(s.mode))return;
const{gd,bs,ik,em,es,am,mt,rd,bg,fg,tr:K,ivory:V,emerald:E,amber:A,cyan:Y}=T,tx=(t,x,y,cl0,sz,al='left',sf=0)=>{c.fillStyle=cl0;c.font=F(sz,sf);c.textAlign=al;c.fillText(t,x,y);},tc=(t,x,y,cl0,sz,sf=0)=>tx(t,x,y,cl0,sz,'center',sf),tr=(t,x,y,cl0,sz,sf=0)=>tx(t,x,y,cl0,sz,'right',sf),rr=(x,y,ww,hh,f,r=5,st=bs)=>{c.fillStyle=f;c.strokeStyle=st;c.beginPath();c.roundRect(x,y,ww,hh,r);c.fill();c.stroke();},fr=(x,y,ww,hh,cl0)=>{c.fillStyle=cl0;c.fillRect(x,y,ww,hh);},dt=(x,y,r,cl0)=>{c.fillStyle=cl0;c.beginPath();c.arc(x,y,r,0,M.PI*2);c.fill();},pc=(x,y,ww,hh,t)=>pC(c,x,y,ww,hh,t),rv=(v,d=100)=>R(v??d),{aircraft:ac,mission:m,weather:wt}=s,brg=rI?.bearingDeg??270,kts=R(m2k(ac.airspeed)),sm=m.id=='stormBeaconRescue',w2=w/2,pr=m.passedRings,hl=rv(ac.airframe,96),en=rv(ac.engineHealth),wn=rv(ac.wingHealth),alt=MX(0,R(m2f(ac.y))),fP=R(cl(ac.fuel/MX(1,ac.maxFuel)*100,0,100)),e=R(wt?.frontEtaSec??(sm?72:158)),ps=p.status||'ON GLIDE',lm=p.lamps||['W','W','R','R'],lp=lm.join(''),gn=ac.gearDown,fl=R(ac.flapsDeg),hdg=(R(-ac.yaw*180/M.PI)%360+360)%360,xw=R(wt?.crosswindKt??14),bnk=R(M.abs(ac.roll*180/M.PI)),pg=ac.peakG||1.1,ds=!!wt?.distantStorm,gr=ac.estGrade||'A',tp=R(cl(ac.throttle??.68,0,1)*100),mp=R(cl(ac.mixtureRatio??.78,0,1)*100),wL=R((ac.waterTankPct||72)*25),e0='#6ee7b7',e1='#a7f3d0',yl='#fef08a',B='95-125';
if(s.cameraMode=='cockpit'){cK(c,w,h,s,rI);pP(c,14,48,p);tR(c,w-110,48,94,s);pR(c,w2,h*.34,ac);return;}
const ban=sm?'FIRE DROP ZONE · ENG-1 FEATHERED · RELEASE [SPACE]':`✓ GATE ${pr} CLEAN +250 · TWR: RWY 27 CLEAR ${xw}KT · PAPI ${lp}`;
if(s.hudMinimal){hT(c,w2,12,256,ac,brg);tR(c,w-108,12,94,s);aT(c,12,R(h*.5-110),220,ac);lP(c,w-70,R(h*.5-110),220,ac);pR(c,w2,h/2,ac);c.save();rr(w2-248,h-60,496,26,T.dk,6);tc(ban,w2,h-43,gd,10.5);c.restore();return;}
if(s.mode=='title')fT(c,w,h,s,p);
const sw0=w<1180,k=(a,b)=>sw0?a:b,lw=sm?k(242,330):k(290,354),rw0=sm?k(252,340):k(300,354),rh0=k(166,184),lh=sm?k(112,122):rh0,hp=n=>(''+(hdg+n+360)%360).padStart(3,'0'),cw=MN(sm?540:504,w-lw-rw0-(sm?44:52)),cx=(w+lw-rw0-cw)/2,mx=cx+cw/2,ib=kts>=95&&kts<=125,bw0=k(60,72),fx=cx+cw-k(168,184),sy=k(186,206),sh=k(136,156),sw=k(126,136),sB=sy+sh,smy=sy+sh/2,sb=sh-58,dv=ac.divertDecision,ds0=/pen|com|div/.test(dv),rw=k(136,148),rx=w-rw-16,gw=k(200,220),gh=k(116,128),gx=w-gw-16,gy=sB+k(8,14),ry=sw0?(ds0?sB+118:h-208):MN(h-252,sB+156),rh=sw0&&ds0?50:66,cw0=MN(336,w*.3),o=rh<56?[15,29,42]:[18,34,49];
c.save();pc(16,12,lw,lh,sm?'WILDFIRE DROP · SORTIE 6/6':ds?'WILDFIRE 420M TO TOWN · 4/6':'SORTIE 4/6 · MEDEVAC · PHASE 2/3');
(sm?[['[OK] Scoop 1,800 L · North Cove',em],['[  ] Drop Head Line · 150 FT',am],['[  ] Return RWY 27 · Fuel >=25%',ik],[`HULL ${hl}% · FUEL ${fP}% · EST ${gr}`,mt]]:[['[OK] 1. Load Patient - Cove (165 KG)',em],[`[OK] 2. Harbor Gates ${pr}/8 (${B} KT)`,pr>=6?em:ik],['[  ] 3. Land RWY 27 Before Storm Wall',ik],[`${fP>=15?'[OK]':'[  ]'} 4. Reserve >=15% (+$150) · Par (+$200)`,fP>=15?em:mt]]).map(([t,cl0],i)=>tx(t,25,49+i*k(15,17),cl0,k(9.8,10.8)));
if(!sm){rr(24,lh-52,lw-16,46,bg);tx('RULE: MAX 1.4 G WITH PATIENT',32,lh-35,yl,k(9.5,10.5));tx(`${pg<=1.4?'KEPT':'EXCEEDED'} · PEAK ${pg.toFixed(1)} G · EST GRADE ${gr}`,32,lh-17,pg<=1.4?e0:rd,k(9.2,10));}
pc(cx,12,cw,sm?k(128,148):k(120,128));rr(cx+1,13,cw-2,30,es);tc(`${hp(330)}  ${hp(345)}   HDG ${hp(0)}° W   ${hp(15)}  ${hp(30)}`,mx,32,gd,k(11,12.5));
if(sm){rr(cx+6,48,cw-12,k(44,52),es);tc('WATER DROP · HOLD THE LINE',mx,k(77,83),gd,k(20,27),1);tc(`WATER AWAY! ${wL.toLocaleString()} L · FIRE 64% HELD`,mx,k(118,132),am,k(12.5,17),1);}
else{rr(cx+8,48,cw-16,28,bg);tx('RESCUED 4/6 · STORM 1.8 NM',cx+16,66,V,k(9.5,10.5));fr(fx,57,bw0,9,'#3a140c');fr(fx,57,bw0*cl(e/180,0,1),9,bs);tr(`LANDFALL ${fmt(e)}`,cx+cw-16,66,yl,k(10,11.2));rr(cx+8,81,cw-16,k(42,49),fg);
const tx0=cx+14,tw=k(38,48),th0=k(14,16),ty0=k(95,97),tm=tx0+tw/2,stk=ac.onSpeedStreak??(ib?4:0),bw1=k(66,78),bx1=cx+cw-14-bw1,by1=k(91,94),tmx=(tx0+tw+(stk>=2?bx1:cx+cw-14))/2;
rr(tx0,ty0,tw,th0,'#0a2b1c',7,bs);fr(tm-4.5,ty0+2,1.4,th0-4,e0);fr(tm+3.1,ty0+2,1.4,th0-4,e0);dt(tm+cl(ac.slipBall||0,-1,1)*(tw/2-6),ty0+th0/2,k(4,4.8),'#facc15');
if(stk>=2){rr(bx1,by1,bw1,k(22,23),'#facc15',5,bs);tc('ON RAILS x'+stk,bx1+bw1/2,by1+k(14.5,15.5),'#12100e',k(8.4,9.6));}
tc(ib?'COORDINATED TURN · ON SPEED +380':`APPROACH TRIM · TARGET ${B} KT`,tmx,99,ib?e1:gd,k(9.2,10.8));tc(`${kts} KT (${B}) · BANK ${bnk}° · SLIP 0.3° · ${ps}`,tmx,k(116,120),V,k(8.4,9.8));}
c.restore();pD(c,w-rw0-16,12,s,rw0,rh0);pR(c,w2,h*.48,ac);if(ac.stalling)cA(c,w2,150,s);c.save();c.lineWidth=1.2;
pc(16,sy,sw,sh,'AIRSPEED KT');fr(26,sy+28,5,sb,K);fr(26,sy+28+sb*.25,5,sb*.5,em);[130,110,90].map((v,i)=>tx(''+v,35,sy+36+i*(sh-72)/2,mt,9));
rr(54,smy-18,sw-64,34,es);tc(''+kts,54+(sw-64)/2,smy+7,gd,24,1);tx(`AOA +${(ac.aoaDeg??4.2).toFixed(1)}° · +${MX(0,kts-(ac.stallSpeedKt||54))}K`,22,sB-18,em,k(8.6,9.2));tx(`THR ${tp}% · ${ib?'ON BAND':'TRIM'}`,22,sB-6,ik,k(8.8,9.2));
if(ds0){
const dy=sB+8,dw=k(238,254),ph=k(34,46),pl=(py,on,t1,t2)=>{rr(24,py,dw-16,ph,on?fg:T.p2,5,bs);tx(t1,32,py+k(14,18),on?V:ik,k(11,12.5));tx(t2,32,py+k(28,35),on?e1:mt,k(9,10.5));};
pc(16,dy,dw,k(104,140),`CREW CALL · KEY [1/2] · ${MX(1,R(11-((s.elapsed||0)%11)))}s`);
pl(dy+26,dv!='divert',ds?'[1] DROP FLANK & PUSH 27':'[1] PUSH RWY 27',ds?`+$620 WATER ${wL}L · ${xw}KT`:`+$480 FULL · ${xw}KT XWIND`);pl(dy+26+ph+k(4,8),dv=='divert','[2] DIVERT COVE','+$220 SAFE · -$90 REP');
}
pc(rx,sy,rw,sh,'ALT FT · PAPI');fr(rx+10,sy+28,5,sh-64,K);dt(rx+12.5,smy-4,4.5,em);[alt+100,alt,MX(0,alt-100)].map((v,i)=>tx(''+v,rx+18,sy+35+i*(sh-78)/2,mt,8.8));
rr(rx+52,smy-22,rw-62,32,es);tc(''+alt,rx+52+(rw-62)/2,smy+2,gd,21,1);tc(`AGL ${alt} · DRIFT ${R(MX(0,(ac.crabDeg??6)/2))}°R`,rx+rw/2,sB-24,em,k(8.5,9.2));
lm.map((v,i)=>dt(rx+16+i*12,sB-10,4,v=='W'?bs:rd));tr(ps,rx+rw-10,sB-6,ps=='ON GLIDE'?em:am,9.8);
pc(gx,gy,gw,gh,'RUN-IN GATE');tr('STREAK x4',gx+gw-10,gy+15.5,e0,10);
[[`[OK] SPD ${kts} KT`,B],[`[OK] HGT ${alt} FT`,'100-165'],[`[OK] LINE ${R(MN(99,M.abs(rI?.lateralOffsetM??4)))} M`,`PAPI ${lp}`]].map(([l,rt],i)=>{const y0=gy+39+i*k(15,17);tx(l,gx+10,y0,em,k(9.4,10.2));tr(rt,gx+gw-10,y0,mt,k(9.4,10.2));});
rr(gx+8,gy+gh-32,gw-16,24,fg);tc('STABLE - CLEARED AT RING',gx+gw/2,gy+gh-16,e1,k(9.2,10));
pc(16,ry,cw0,rh);rr(24,ry+8,30,rh-16,es);dt(39,ry+rh/2-4,5,gd);fr(32,ry+rh/2+3,14,7,gd);tx('CREW CHIEF BRAM · 118.4 MHz',62,ry+o[0],am,9.5);
const[m1,m2]=sm?['Lead 1 over the fire head -','release water [SPACE] at 150 ft!']:(en<95||wn<95?["Left wing's bent - hold left stick,",`${fP}% fuel - RWY 27 cleared to land!`]:['All systems green -','cleared to land RWY 27.']),bw=MN(890,w-252),bx=w2-36-bw/2,dy0=h-144,aw=(bw-48)/7,d0='#14100ce8',d1='#2a2219',og='#106e44',ob='#b46c10',or='#b42a24',of='#342e26',x0=76,dw=(bw-152)/6,r=MN(34,R((dw-8)/2)),vb=(vx,pct,cl0,lb,vl=R(pct)+'%')=>{const fh=R(60*cl(pct,0,100)/100);fr(vx,32,10,60,d1);fr(vx,92-fh,10,fh,cl0);tc(lb,vx+5,104,gd,8);tc(vl,vx+5,114,V,8);};
tx(m1,62,ry+o[1],ik,9.5);tx(m2,62,ry+o[2],ik,9.5);
if(bx>152){rr(16,h-134,134,120,d0,8);tc('AIRMANSHIP',83,h-116,bs,10);tc((ac.airmanshipPts||3420).toLocaleString(),83,h-82,V,24,1);tc('STREAK x4 · +2.0x',83,h-60,e0,9.5);['CDT','PLT','ACE'].map((t,i)=>{const px=24+i*40,a=i==2;rr(px,h-44,36,20,a?ob:d1,4);tc(t,px+18,h-31,a?'#fff':mt,9);});}
rr(bx,dy0-22,bw,18,d0,5);tc('12 SORTIES · 4 AIRCRAFT · 12 REFITS · 18 MEDALS · 3 STORMS · 4 LIVERIES · SEASON 1',bx+bw/2,dy0-9.5,gd,bw<800?8.5:9.8);
c.save();c.translate(bx,dy0);rr(0,0,bw,138,d0,9);fr(18,0,bw-36,2,bs);
[[`GEAR ${gn?'DN':'UP'}`,gn?og:ob],['FLAPS '+fl+'°',ob],['LOW FUEL',fP<20?or:of],['ENG HOT',en<85?ob:of],['ROLL BIAS',wn<95?ob:of],['STALL',ac.stalling?or:of],[ps,ps=='ON GLIDE'?og:ob]].map(([t,cl0],i)=>{const lx=14+i*(aw+3.5);rr(lx,7,aw,15,cl0,3);tc(t,lx+aw/2,18,V,8.2);});
[[12,tp,E,'THR'],[30,mp,bs,'MIX'],[48,fl/30*100,Y,'FLP',fl+'°'],[bw-60,fP,Y,'FUEL'],[bw-42,en,en<85?A:E,'ENG'],[bw-24,hl,hl<85?A:E,'HULL']].map(a=>vb(...a));
[aS,aH,aL,(x2,a,b,rd0,d)=>hC(x2,a,b,rd0,d,brg),vG,fR].map((fn,i)=>{const dx=x0+dw*(i+.5);fn(c,dx,68,r,ac);tc(DL[i],dx,114,V,8.5);});
tc('6 SORTIES · 4 AIRCRAFT · 12 REFITS | W/S PITCH · A/D ROLL · Q/E RUDDER · F FLAPS · G GEAR · 1/2 DECIDE · C CAM',bw/2,134,gd,bw<800?8:9);
c.restore();c.restore();tR(c,w-116,h-114,98,s);if(s.mode=='paused'){fr(0,0,w,h,'#14100cb8');tc('PAUSED — PRESS SPACE TO RESUME',w2,h/2,gd,28,1);}
}