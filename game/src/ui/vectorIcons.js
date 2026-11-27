const s=(w,d,f='currentColor')=>`<svg width=${w} height=${w} viewBox="0 0 24 24" fill="${f}"><path d="${d}"/></svg>`;

export const VECTOR_ICONS={
plane:s(14,'M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z'),
wrench:s(13,'M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z'),
compass:s(13,'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm2 12l-6 2 2-6 6-2z'),
fuel:s(13,'M6 4h8v16H6zm10 4h2v9a2 2 0 0 0 4 0V8l-3-3z'),
retry:s(13,'M17.65 6.35A7.95 7.95 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z'),
star:s(11,'M12 2l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z','#f59e0b'),
};
export function iconMarkup(name){
return VECTOR_ICONS[name]||'';
}
export function listIconKeys(){
return Object.keys(VECTOR_ICONS);
}