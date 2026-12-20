
const pop=x=>{x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0F0F0F0F)*0x01010101)>>>24};
const choose=(n,k)=>{if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n+1-i)/i;return Math.round(a);};
const sub=(n,k)=>Array.from({length:1<<n},(_,i)=>i).filter(i=>pop(i)===k);
function census(n,k,p,i){
 const E=sub(n,k), S=sub(n,i),C=sub(n,p+i);
 if(E.length>22)throw Error('too many families');
 const restrict=(W,pred)=>W.map(s=>E.reduce((v,e,j)=>v|(pred(e,s)?1<<j:0),0));
 const T=restrict(S,(e,s)=>!(e&s)),Z=restrict(C,(e,c)=>pop(e&c)<p);
 const limit=1<<E.length,B=choose(k+i,k-p);let checked=0,positive=0,max=0,near=-1,ext=0,cut=0;
 for(let f=1;f<limit;f++){
  if(T.some(t=>!(t&f)))continue;checked++;
  const covers=C.filter((_,t)=>!(Z[t]&f));if(!covers.length)continue;
  positive++;if(covers.length>max)max=covers.length;if(covers.length>B)throw Error('theorem');
  if(covers.length!==B){near=Math.max(near,covers.length);continue;}
  ext++;let U=0;for(let j=0;j<E.length;j++)if(f>>j&1)U|=E[j];
  if(pop(U)!==k+i||pop(f)!==choose(k+i,k))throw Error('uniqueness');
 }
 return{n,k,p,i,checked,positive,max,near,ext};
}
const cases=[[5,3,2,2],[6,3,2,2],[6,3,2,3],[6,4,3,2],[7,4,3,2],[7,5,3,2],[7,5,4,2],[7,6,4,1]];
const out=cases.filter(([n,k])=>choose(n,k)<=22).map(x=>census(...x));
function evaluate(E,C,p,U,i,k){
 if(U.some(s=>E.every(e=>e&s)))return null;const t=C.filter(c=>E.every(e=>pop(c&e)>=p));if(!t.length)return null;
 const n=t.length,s=p+i,d=k-p,B=choose(k+i,d);if(n>B)throw Error('count');
 let depth=0, far=[];
 for(let j=0;j<t.length;j++)for(let l=0;l<j;l++){
  const r=s-pop(t[j]&t[l]);if(r>d)throw Error('diameter');
  if(r>depth){depth=r;far=[t[j],t[l]];}
 }
 for(const c of t.slice(0,8)){
  let hist=Array(d+1).fill(0);for(const q of t)hist[s-pop(c&q)]++;
  if(hist.some((r,j)=>r>choose(s,j)*choose(d,j)))throw Error('local bound');
 }
 if(depth===d&&p>=2*d-1){const X=far[0]|far[1];if(t.some(q=>q&~X))throw Error('localization');}
 if(n===B){const X=E.reduce((s,e)=>s|e);if(pop(X)!==k+i||E.length!==choose(k+i,k))throw Error('uniqueness random');}
 return {n,depth,ext:n===B};
}
let seed=27071;const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%n;
const random={trials:0,covers:0,depths:{},maximal:0};
for(const [n,k,p,i] of [[7,3,2,2],[8,4,3,3],[8,5,3,2],[9,5,3,3],[10,6,4,3],[10,7,4,2],[11,7,4,3],[11,8,5,2],[12,8,5,3],[12,9,5,2],[12,10,6,1]]){
 let E=sub(n,k),S=sub(n,i),C=sub(n,p+i);
 for(let j=0;j<90;j++){
  const c=C[rand(C.length)],w=j%3===0?0:1, U=E.filter(e=>pop(c&e)>=p);
  const c2=C[rand(C.length)];const pool=w?U.filter(e=>pop(c2&e)>=p):U;
  const F=pool.filter(e=>rand(100)<40+5*(j%12));
  if(!F.length)continue;random.trials++;
  const v=evaluate(F,C,p,S,i,k);if(v){random.covers++;random.depths[v.depth]=(random.depths[v.depth]??0)+1;random.maximal+=+v.ext;}
 }
}
const second=[];
for(const [k,p,i] of [[3,2,2],[4,3,3],[5,3,2],[7,5,2],[8,5,2],[9,6,4],[10,7,4],[11,8,3]]){
 const d=k-p,n=k+i+1, B=choose(k+i,d);
 const X=(1<<(n-1))-1, F=sub(n-1,k).concat(((1<<(k-1))-1)|(1<<(n-1)));
 const s=sub(n,i),C=sub(n,p+i);
 const t=C.filter(c=>F.every(e=>pop(c&e)>=p));
 if(!t.length||s.some(q=>F.every(e=>q&e))||t.length!==B-choose(k-1,d)||t.some(c=>c&~X))throw Error('second witness');
 second.push([k,p,i,B,t.length]);
}
for(const [k,p,i] of [[3,2,2],[5,3,3],[7,4,2]]){ // literal finite controls for the cross-cover formula
 const n=k+i+2,X=(1<<(k+i))-1,F=sub(k+i,k);
 for(const l of [p+i,p+i+1,k+i+1])for(const a of sub(n,l)){
  if((pop(a&X)>=p+i)!==F.every(b=>pop(a&b)>=p))throw Error('cross');
 }
}

let independent={families:0,positive:0,firsts:{},second:0,stability:0};
for(const [n,k,p,i] of [[5,3,2,2],[6,3,2,2],[6,4,3,2],[7,4,3,2]]){
 const E=sub(n,k),T=sub(n,i),C=sub(n,p+i);
 if(E.length>21)continue;
 const keys=E.map(e=>({trans:T.flatMap((t,j)=>e&t?[]:[j]),rejects:C.flatMap((c,j)=>pop(e&c)<p?[j]:[])}));
 const t=Array(T.length).fill(0),b=Array(C.length).fill(0);
 let high=0,second=-1,ext=0,eligible=0,pos=0;
 function go(l,support,size){if(l===E.length){
  if(t.some(x=>x===0))return;eligible++;let m=b.filter(x=>!x).length;
  if(!m)return;
  pos++;if(m>high){if(high)second=Math.max(second,high);high=m;ext=1;}else if(m<high)second=Math.max(second,m);else ext++;
  return;
 }
 go(l+1,support,size);for(const j of keys[l].trans)t[j]++;for(const j of keys[l].rejects)b[j]++;
 go(l+1,support|E[l],size+1);for(const j of keys[l].rejects)b[j]--;for(const j of keys[l].trans)t[j]--;
 }go(0,0,0);
 const ref=out.find(q=>q.n===n&&q.k===k&&q.p===p&&q.i===i);
 if(!ref||ref.checked!==eligible||ref.positive!==pos||ref.max!==high||ref.near!==second||ref.ext!==ext)throw Error('direct replay');
 independent.families+=eligible;independent.positive+=pos;independent.firsts[[n,k,p,i]]=[high,second,ext];
}
const boundary=[];
for(const [p,i] of [[2,2],[2,3],[2,4],[3,2],[3,3],[4,2],[4,3],[5,3]]){
 const k=2*p,m=p+i,Q=sub(m,p),F=Q.map(q=>Array.from({length:m},(_,j)=>q>>j&1?3<<(2*j):0).reduce((s,x)=>s|x,0));
 const S=sub(2*m,i),C=sub(2*m,m),z=C.filter(c=>F.every(e=>pop(c&e)>=p));
 if(z.length!==2**m||S.some(c=>F.every(e=>c&e)))throw Error('half boundary');
 if(z.some(s=>Array.from({length:m},(_,j)=>pop(s&(3<<(2*j)))).some(v=>v!==1)))throw Error('half structure');
 boundary.push([k,p,i,2**m,choose(k+i,k-p)]);
}
for(const [n,k,p,i] of [[7,3,2,2],[8,5,3,2],[9,6,4,2],[10,7,4,2],[11,8,5,2],[12,9,5,2]]){
 const d=k-p,s=p+i,C=sub(n,s),S=sub(n,i),pool=sub(n,k),X=(1<<(k+i))-1,F0=pool.filter(x=>!(x&~X));
 for(const f of pool.filter(x=>x&~X)){
  const F=F0.concat(f),T=C.filter(c=>F.every(e=>pop(c&e)>=p));if(T.some(c=>c&~X))throw Error('outside locus');
  if(S.some(q=>F.every(e=>q&e)))throw Error('ordinary tau');
  const g=choose(k+i,d)-T.length;
  if(g<Math.min(p,choose(s-2,d),choose(k-1,d)))throw Error('gap');
  if(p>=2*d-1&&i>=d-1&&T.length>choose(k+i,d)-choose(k-1,d))throw Error('second');
  independent.stability++;
 }
}
independent.second=second.length;
console.log(JSON.stringify({out,random,second,independent,boundary}));
