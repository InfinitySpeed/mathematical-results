// Literal lexicographic transfer and deterministic alteration for every initial subset.
function pop(x){x>>>=0;let c=0;while(x){x&=x-1;c++}return c}
function connected(G){let all=(1<<G.length)-1,R=1,L;do{L=R;for(let i=0;i<G.length;i++)if(R&(1<<i))R|=G[i]}while(R!==L);return R===all}
function cls(G,k){let n=G.length,A=[];for(let S=0;S<1<<n;S++)if(pop(S)===k){let ok=true;for(let i=0;i<n;i++)if(S&(1<<i))if((S&G[i])!==(S&~(1<<i)))ok=false;if(ok)A.push(S)}return A}
function closure(G,S){let R=S;for(let i=0;i<G.length;i++)if(S&(1<<i))R|=G[i];return R}
function total(G,S){for(let i=0;i<G.length;i++)if((S&(1<<i))&&!(G[i]&S))return false;return true}
function gamma(G){let best=G.length;for(let S=1;S<1<<G.length;S++)if(pop(S)<best&&G.every(x=>x&S))best=pop(S);return best}
function iso(G,k){let C=cls(G,k),best=G.length;for(let S=0;S<1<<G.length;S++){if(pop(S)>=best||!total(G,S))continue;let R=closure(G,S);if(C.every(x=>x&R))best=pop(S)}return best}
function get(P,n,v){let G=Array(n).fill(0);for(let i=0;i<P.length;i++)if(v&(1<<i)){let [a,b]=P[i];G[a]|=1<<b;G[b]|=1<<a}return G}
let lex=0,alterations=0,graphs=0;
for(let n=2;n<=5;n++){let P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push([i,j]);for(let h=0;h<1<<P.length;h++){let G=get(P,n,h);if(!connected(G))continue;graphs++;
if(n<=4)for(let k=2;k<=3;k++){
let A=Array(n*k).fill(0);
for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let x=Math.floor(i/k),y=Math.floor(j/k);if(x===y||G[x]&(1<<y)){A[i]|=1<<j;A[j]|=1<<i}}
if(iso(A,k)!==gamma(G)||gamma(A)!==gamma(G))throw Error("lex");lex++
}
for(let k=2;k<=n;k++){let C=cls(G,k);for(let S=0;S<1<<n;S++){let D=S,I=0,R0=((1<<n)-1)&~closure(G,S);
for(let i=0;i<n;i++)if((S&(1<<i))&&!(G[i]&S)){I++;D|=(G[i]&-G[i])}
let R=closure(G,D),L;
while(L=C.find(c=>!(c&R))){let a=L&-L,b=(L^a)&-(L^a);D|=a|b;R=closure(G,D)}
if(!total(G,D)||C.some(c=>!(c&R))||pop(D)>pop(S)+I+2*Math.floor(pop(R0)/k))throw Error("alteration");alterations++
}}
}}
const out={graphs,lex,alterations};if(typeof console!=="undefined")console.log(out);else globalThis.result=out;
