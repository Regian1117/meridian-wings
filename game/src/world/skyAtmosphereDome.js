import*as T from '../../vendor/three.module.min.js';

export function createSkyAtmosphereDome(scene){
const C=T.Color,U=v=>({value:v}),u={tp:U(new C(0x1a3b64)),md:U(new C(0x5c85a6)),hr:U(new C(0xff9e74)),cl:U(new C(0xffdfc8)),cs:U(new C(0x627c96)),cr:U(new C(0xff8c5a)),sn:U(new T.Vector3(-.92,.19,-.08).normalize()),gl:U(1),mn:U(0),cv:U(.49)},mat=new T.ShaderMaterial({
side:T.BackSide,depthWrite:!1,uniforms:u,
vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`#define S smoothstep
#define V vec3
#define W vec2
#define F float
#define N normalize
#define D dot
#define X mix
#define P pow
uniform V tp,md,hr,cl,cs,cr,sn;uniform F gl,mn,cv;varying V v;
F h2(W p){return fract(sin(D(p,W(127.1,311.7)))*43758.5);}
F n2(W p){W i=floor(p),f=fract(p);f*=f*(3.-2.*f);return X(X(h2(i),h2(i+W(1,0)),f.x),X(h2(i+W(0,1)),h2(i+W(1,1)),f.x),f.y);}
F fb(W p){F r=0.,a=.5;for(int i=0;i<4;i++){r+=a*n2(p);p*=2.05;a*=.5;}return r;}
void main(){V d=N(v);F h=clamp(d.y,0.,1.),s=max(D(d,N(sn)),0.);
V c=X(X(hr,md,S(0.,.22,h)),tp,S(.18,.82,h));W p=d.xz/(max(0.,d.y)+.22);
F ci=S(.52,.8,fb(p*W(.85,1.85)+W(1.4,-.7)))*S(.09,.34,d.y)*.62,cm=S(cv,cv+.2,fb(p*W(.52,.72)+W(.8,1.3)))*(1.-S(.34,.78,d.y)*.62);
F sc=1.-S(.935,.988,s)*(.86*S(.3,.42,cv)),cd=clamp((cm*.88+ci)*S(.02,.14,d.y)*sc,0.,.76);
V cc=X(cs,cl,S(.08,.68,cm))+cr*P(s,14.)*.44*gl;
c=X(c,cc,cd)+V(1.,.52,.32)*P(s,7.)*.42*gl+V(1.,.74,.44)*P(s,34.)*.8*gl+V(1.,.9,.66)*S(.99935,.99985,s)*(1.-cd*.3)*gl;
if(mn>.1){V m=N(V(-.52,.36,-.68));c+=V(.95,.96,1.)*max(0.,S(.9978,.9985,D(d,m))-S(.9978,.9986,D(d,N(m+V(.022,.012,0.)))))*mn*(1.-cd*.2);}
gl_FragColor=vec4(c,1.);}`,
}),dm=new T.Mesh(new T.SphereGeometry(4200,32,20),mat);scene.add(dm);
return{update(pr,m,ac){const t=m=='twilight',q=m=='squall',x=(k,v)=>u[k].value.setHex(v);x('tp',pr.skyTop);x('md',pr.skyMid);x('hr',pr.skyHorizon);x('cl',q?0xc8dced:t?0xd4b6c4:0xffdfc8);x('cs',q?0x445d78:t?0x354970:0x627c96);x('cr',q?0xe0f2fe:t?0xf59e6c:0xff8c5a);u.cv.value=q?.28:t?.5:.49;u.gl.value=q||t?.3:1;u.mn.value=t?1:0;u.sn.value.set(q||t?-.65:-.92,q||t?.14:.19,q||t?-.45:-.08).normalize();dm.position.set(ac.x,0,ac.z);}};
}