console.log(JSON.stringify((function(){
"use strict";
function pop(x){let z=0;while(x){x&=x-1;z++;}return z;}
function perfect(g,U){if(!U)return [];const v=31-Math.clz32(U&-U),R=U^(1<<v);for(let n=R&~g[v];n;n&=n-1){const w=n&-n,a=perfect(g,R^w);if(a)return [[v,31-Math.clz32(w)],...a];}return null;}
function mask(L){return L.reduce((s,v)=>s|(1<<v),0);}
function cert(g,u,blocks){
const need=blocks.slice(0,2).map(mask);
if((need[0]&need[1])||blocks.flat().length!==pop(u))throw Error("blocks");
for(let s=u;;s=(s-1)&u){let x=u^s,odd=0,labels=Array(g.length).fill(-1),i=0;
 while(x){let f=x&-x,a=0;x^=f;while(f){const v=f&-f,j=31-Math.clz32(v);f^=v;labels[j]=i;a++;const P=x&~g[j];f|=P;x^=P;}i++;odd+=a%2;}
 if(odd===pop(s)+2){if(s&(need[0]|need[1]))throw Error("removed odd vertex");const c=labels[blocks[0][0]],d=labels[blocks[1][0]];if(c===d)throw Error("common odd component");
 for(const [a,b] of blocks.slice(2)){if((s>>a&1)&&(s>>b&1))throw Error("two deleted");const z=(s&(1<<a|1<<b));if(z){const v=s>>a&1?b:a;if(labels[v]===c||labels[v]===d)throw Error("split pair component");}
 else if(labels[a]!==labels[b])throw Error("pair split across components");}
 return true;}if(!s)break;}return false;
}
function make(B,M){const n=B.flat().length,g=Array(n).fill(0);const add=(a,b)=>{g[a]|=1<<b;g[b]|=1<<a;};let k=0;for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++)for(const a of B[i])for(const b of B[j])if(M(k++))add(a,b);return g;}
function blocks(sizes){let p=0;return sizes.map(s=>Array.from({length:s},()=>p++));}
function validate(g,L,Y){const flat=Y.flat();if(flat.length!==g.length||new Set(flat).size!==g.length||L.join()!==Y.map(s=>s.length).sort((a,b)=>b-a).join())throw Error("partition sizes");for(const S of Y)for(const a of S)if(g[a]&mask(S))throw Error("not independent");}
function short(g,X,Y,P){
 for(const a of X)for(const b of Y)if(!(g[a]>>b&1))return [[a,b],-1];
 for(let i=0;i<P.length;i++){const [x,y]=P[i];
 for(const [a,b] of [[x,y],[y,x]])for(const v of X)if(!(g[v]>>a&1))for(const w of Y)if(!(g[w]>>b&1))return [[v,a,w,b],i];}
 return null;
}
function directPairs(L){const p=[];for(let i=0;i<L.length;i+=2)p.push([L[i],L[i+1]]);return p;}
let ex=0,blocked=0,nonuniform=0,certs=0,minimum=Infinity,successNonuniform=0;
const six=blocks([3,3,2]);
for(let v=0;v<2**21;v++){const g=make(six,k=>v>>k&1),w=perfect(g,255);ex++;const sw=short(g,six[0],six[1],[six[2]]);if(!!w!==!!sw)throw Error("one relay equivalence");if(w){if(v%83===0)validate(g,[2,2,2,2],w);continue;}blocked++;
 for(const x of six[0])if((g[x]&56)!==56)throw Error("not complete join");
 const e=(a,L)=>pop(g[a]&mask(L)),s=e(6,six[0])+e(6,six[1])+e(7,six[0])+e(7,six[1]);minimum=Math.min(minimum,s);if(s<6||!cert(g,255,six))throw Error("Tutte witness");certs++;}
let seed=7171;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>10)%n;}
for(const sz of [[1,1,2,2],[1,3,2,2],[3,5,2],[5,7,2,2],[3,7,2,2],[5,5],[1,5,2]]){const B=blocks(sz),N=sz.reduce((s,x)=>s+x,0);for(let q=0;q<650;q++){
 const cross=sz[0]*sz[1],g=make(B,i=>(q%2===0&&i<cross)||rnd(10)<q%11);const w=perfect(g,(1<<N)-1);nonuniform++;
 if(!w){if(!cert(g,(1<<N)-1,B))throw Error("missing parity certificate");
 for(const P of B.slice(2)){const e=i=>P.reduce((s,v)=>s+pop(g[v]&mask(B[i])),0);if(e(0)*sz[1]+e(1)*sz[0]<2*sz[0]*sz[1])throw Error("normalized charge");}}
 else{successNonuniform++;validate(g,Array(N/2).fill(2),w);}}}
let steps=0,menus=0,hosts=0;
function fusion(g,O,P,d){const A=O.reduce((z,x)=>z+x.length,0);if(P.length*O.length+(O.length-1)*A<=d*O.length)throw Error("ungated");
 for(let i=0;i<O.length;i++)for(let j=i+1;j<O.length;j++){
  const X=O[i],Y=O[j],w=short(g,X,Y,P);if(w){const [R,f]=w,PP=P.filter((_,j)=>j!==f).concat(directPairs(R),directPairs(X.filter(v=>!R.includes(v))),directPairs(Y.filter(v=>!R.includes(v))));steps++;return [O.filter((_,k)=>k!==i&&k!==j),PP];}}
 throw Error("fusion failed");
}
for(let n=6;n<=18;n++)for(let k=Math.floor(n/3)+1;k<=Math.floor(n/2);k++){
 const r=n-2*k,B=blocks([...Array(r).fill(3),...Array(k-r).fill(2)]);
 if(!r)continue;
 for(let q=0;q<45;q++){
 const g=Array(n).fill(0),table=[];for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++)for(const a of B[i])for(const b of B[j])table.push([a,b]);
 for(let z=table.length-1;z;z--){const j=rnd(z+1);[table[z],table[j]]=[table[j],table[z]];}
 for(const [a,b] of table)if(pop(g[a])<k&&pop(g[b])<k&&rnd(10)<8){g[a]|=1<<b;g[b]|=1<<a;}
 hosts++;
 for(let t=0;t<=r;t++)for(let p=0;p<=Math.floor((n-3*t)/2);p++){let O=B.slice(0,r),P=B.slice(r);for(let j=0;j<p-k+t;j++)[O,P]=fusion(g,O,P,k);const Y=O.slice(0,t);
 for(const rest of O.slice(t)){P.push(rest.slice(0,2));Y.push([rest[2]]);}
 Y.push(...P.slice(0,p));for(const R of P.slice(p))for(const v of R)Y.push([v]);validate(g,[...Array(t).fill(3),...Array(p).fill(2),...Array(n-3*t-2*p).fill(1)],Y);menus++;}
 }}
if(ex!==2097152||minimum!==6||!blocked||!certs||!steps)throw Error("missing controls");
let formulas=0;for(let n=6;n<=180;n++){const q=Math.floor(n/3);for(let t=0;t<=q;t++)for(let p=0;3*t+2*p<=n;p++){const r=n-2*(q+1);if(t<=r&&r<q+1){}else if(n===3*q&&t>=q-1&&p<=q-t){}else if(n===3*q+1&&t===q&&p===0){}else throw Error("bounded size-three arithmetic");formulas++;}}
return {formulas,ex,blocked,certs,minimum,nonuniform,successNonuniform,hosts,menus,steps};

})()));
