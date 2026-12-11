import examples from './examples.js';
const names={draft:'창가 외풍',hot:'최상층 더위',wall:'외벽 주변 한기',solar:'태양광 검토',facade:'외장 교체 계획',safety:'외장재 탈락 제보'};
function grams(s){const t=s.normalize('NFKC').toLowerCase().replace(/[^가-힣a-z0-9]/g,'');return new Set(Array.from({length:Math.max(0,t.length-1)},(_,i)=>t.slice(i,i+2)))}
const bank=examples.map(([id,s])=>[id,grams(s)]);
export function suggest(text){const out=new Set();for(const s of text.split(/[,.!?\n]|그리고|지만|하고 |이고 /)){if(/않|없|아니|모르|아직|안 해|안 들/.test(s))continue;const g=grams(s);let best=.23,winner='';for(const [id,a] of bank){let n=0;for(const v of g)if(a.has(v))n++;const sim=2*n/(g.size+a.size||1);if(sim>best){best=sim;winner=id}}if(names[winner])out.add(winner)}return [...out].map(id=>({id,label:names[id]}))}
