export function bindAtcRadioComms(st,ev){
const push=(m,d=6)=>{
st.atc.message=m;
st.atc.timer=d;
};
ev.on('ring:passed',({label:l,remaining:r})=>{
push(r>0?`${l} cleared, ${r} gates`:'Final gate cleared RWY 27');
});
ev.on('stall:start',()=>{
push('Stall warning, lower nose',4);
});
ev.on('caution:lowFuel',()=>{
push('Bingo fuel, land RWY 27');
});
ev.on('atc:callout',({message})=>{
push(message);
});
}
export function drawAtcRadioStrip(c,x,y,st,alignR=false){
const t=`PORT TWR · ${st.atc.message||'RWY 27 CLEAR'}`;
c.save();
c.fillStyle='#bae6fd';
c.textAlign=alignR?'right':'center';
c.fillText(t,x,y);
c.restore();
}
