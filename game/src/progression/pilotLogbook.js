const KEY='meridian_wings_logbook_v1';

export function createPilotLogbook(st){
function load(){
try{
if(typeof localStorage==='undefined')return;
const raw=localStorage.getItem(KEY);
if(!raw)return;
const p=JSON.parse(raw);
if(p&&typeof p==='object'){
const lb=st.logbook,N=Number,nf=(v,d)=>N.isFinite(N(v))?N(v):d;
st.logbook={
...lb,
sorties:N(p.sorties)||lb.sorties,
landings:N(p.landings)||lb.landings,
bestScore:N(p.bestScore)||lb.bestScore,
credits:nf(p.credits,lb.credits),
stars:nf(p.stars,lb.stars),
maxStars:nf(p.maxStars,lb.maxStars),
grades:p.grades&&typeof p.grades==='object'?p.grades:lb.grades,
};
}
}catch{}
}
function recordOutcome(id,deb){
st.logbook.sorties++;
if(deb.grade!=='CRASH')st.logbook.landings++;
st.logbook.bestScore=Math.max(st.logbook.bestScore,deb.score||0);
st.logbook.grades[id]=deb.grade;
try{
if(typeof localStorage!=='undefined'){
localStorage.setItem(KEY,JSON.stringify(st.logbook));
}
}catch{}
}
return{load,recordOutcome};
}