import*as T from '../../vendor/three.module.min.js';

export function createSkyAtmosphereDome(scene){
const C=T.Color,U=v=>({value:v});
const u={
tp:U(new C(0x244d7a)),md:U(new C(0x769db8)),hr:U(new C(0xf6c496)),
cl:U(new C(0xfff6e8)),cs:U(new C(0xb0c0d4)),cr:U(new C(0xffc98a)),
sn:U(new T.Vector3(-.92,.21,-.08).normalize()),gl:U(1),mn:U(0),cv:U(.49),
};
const mat=new T.ShaderMaterial({
side:T.BackSide,depthWrite:false,uniforms:u,
vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`#define S smoothstep
#define V vec3
uniform V tp,md,hr,cl,cs,cr,sn;uniform float gl,mn,cv;varying V v;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float r=0.,a=.5;for(int i=0;i<4;i++){r+=a*n2(p);p*=2.05;a*=.5;}return r;}
void main(){V d=normalize(v);float h=clamp(d.y,0.,1.),s=max(dot(d,normalize(sn)),0.);
V c=mix(mix(hr,md,S(0.,.22,h)),tp,S(.18,.82,h));vec2 p=d.xz/(max(0.,d.y)+.22);
float ci=S(.52,.8,fb(p*vec2(.85,1.85)+vec2(1.4,-.7)))*S(.09,.34,d.y)*.62;
float cm=S(cv,cv+.2,fb(p*vec2(.52,.72)+vec2(.8,1.3)))*(1.-S(.34,.78,d.y)*.62);
float sc=1.-S(.935,.988,s)*(.86*S(.3,.42,cv)),cd=clamp((cm*.88+ci)*S(.02,.14,d.y)*sc,0.,.76);
V cc=mix(cs,cl,S(.08,.68,cm))+cr*pow(s,18.)*.34*gl;
c=mix(c,cc,cd)+V(1.,.64,.32)*pow(s,10.)*.28*gl+V(1.,.76,.42)*pow(s,42.)*.65*gl+V(1.,.9,.66)*S(.99935,.99985,s)*(1.-cd*.3)*gl;
if(mn>.1){V m=normalize(V(-.52,.36,-.68));
c+=V(.95,.96,1.)*max(0.,S(.9978,.9985,dot(d,m))-S(.9978,.9986,dot(d,normalize(m+V(.022,.012,0.)))))*mn*(1.-cd*.2);}
gl_FragColor=vec4(c,1.);}`,
});
const dm=new T.Mesh(new T.SphereGeometry(4200,32,20),mat);scene.add(dm);
function update(pr,m,ac){
u.tp.value.setHex(pr.skyTop);u.md.value.setHex(pr.skyMid);u.hr.value.setHex(pr.skyHorizon);
const t=m==='twilight',q=m==='squall';
u.cv.value=q?.28:t?.5:.49;
u.cl.value.setHex(q?0xb6cadc:t?0xd4b6c4:0xfff6e8);
u.cs.value.setHex(q?0x3c536a:t?0x354970:0xb0c0d4);
u.cr.value.setHex(q?0xdbeafe:t?0xf59e6c:0xffc98a);
u.gl.value=q||t?.3:1;u.mn.value=t?1:0;
u.sn.value.set(q||t?-.65:-.92,q||t?.14:.21,q||t?-.45:-.08).normalize();
dm.position.set(ac.x,0,ac.z);
}
return{update};
}
