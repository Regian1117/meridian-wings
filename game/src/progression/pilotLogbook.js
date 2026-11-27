const KEY='meridian_wings_logbook_v1';

export function createPilotLogbook(st){
const ls=typeof localStorage!=='undefined'?localStorage:null,N=Number,nf=(v,d)=>N.isFinite(N(v))?N(v):d;
function load(){
try{
const raw=ls?.getItem(KEY);if(!raw)return;
const p=JSON.parse(raw),lb=st.logbook;
if(p&&typeof p==='object'){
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
const lb=st.logbook;
lb.sorties++;if(deb.grade!=='CRASH')lb.landings++;
lb.bestScore=Math.max(lb.bestScore,deb.score||0);
lb.grades[id]=deb.grade;
try{ls?.setItem(KEY,JSON.stringify(lb));}catch{}
}
return{load,recordOutcome};
}
