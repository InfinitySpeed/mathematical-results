const solve=(A,reverse=false)=>{
const n=A.length, M=(1<<n)-1, m=new Map, pc=new Uint8Array(M+1);for(let i=1;i<=M;i++)pc[i]=pc[i>>1]+(i&1);
const L=n+1;
function F(a,w){let x=0;for(;a;a&=a-1){const y=A[31-Math.clz32(a&-a)]&w;if(y&&!(y&(y-1)))x|=y;}return x;}
function D(a,b){const w=M^(a|b);if(!w)return [0];const k=a*(M+1)+b;if(m.has(k))return m.get(k);
const turn=pc[a|b]&1, own=F(turn?b:a,w),opp=F(turn?a:b,w), raw=w^own;
let cand=own|((raw&~opp)||raw), best=n+1, mask=0;
while(cand){const x=reverse?1<<(31-Math.clz32(cand)):cand&-cand;cand^=x;
for(const p of turn?D(a,b|x):D(a|x,b)){const r=p+(own&x?0:turn?1:L), i=turn?r%L:Math.floor(r/L),j=turn?Math.floor(r/L):r%L;if(i<best){best=i;mask=0}if(i===best)mask|=1<<j;}}
const out=[];for(let j=0;j<=n;j++)if(mask>>j&1)out.push(turn?j*L+best:best*L+j);
m.set(k,out);return out;
}const out=D(0,0).map(x=>[Math.floor(x/L),x%L]).sort();return {out,z:Math.min(...out.map(([a,b])=>a+b)),states:m.size};
};
const graph=(n,E)=>{const a=Array(n).fill(0);for(const [i,j] of E){a[i]|=1<<j;a[j]|=1<<i}return a};
const path=n=>Array.from({length:n-1},(_,i)=>[i,i+1]);const kn=n=>Array.from({length:n},(_,i)=>Array.from({length:i},(_,j)=>[j,i])).flat();
const join=(G,H)=>G.map(x=>x|(((1<<H.length)-1)<<G.length)).concat(H.map(x=>(x<<G.length)|((1<<G.length)-1)));
const families=[
["path",n=>path(n)],["clique",n=>kn(n)],["star",n=>path(n).map((_,i)=>[0,i+1])],["cycle",n=>path(n).concat([[0,n-1]])],
["clique-minus-edge",n=>kn(n).slice(1)],["clique-with-leaf",n=>kn(n-1).concat([[0,n-1]])],
["book",n=>[[0,1],...Array.from({length:n-2},(_,i)=>[[0,i+2],[1,i+2]]).flat()]],
["broom",n=>path(n-1).concat([[1,n-1]])],
["fan",n=>path(n-1).concat(Array.from({length:n-1},(_,i)=>[i,n-1]))],
["almost-clique-with-two-missing",n=>kn(n).filter(([a,b])=>!(a===0&&b<=2))],
["lollipop",n=>kn(n-2).concat([[0,n-2],[n-2,n-1]])],
["double-star",n=>[[0,1],...Array.from({length:n-2},(_,i)=>[i%2,i+2])]]
];
const make=(f,n)=>graph(n,families.find(x=>x[0]===f)[1](n));
const mp=parts=>{const C=parts.flatMap((k,i)=>Array(k).fill(i));return graph(C.length,kn(C.length).filter(([a,b])=>C[a]!==C[b]))};const classical=A=>{const n=A.length,M=(1<<n)-1;let best=n;for(let x=0;x<=M;x++){let k=0;for(let t=x;t;t&=t-1)k++;if(k>=best)continue;let c=x,o;do{o=c;let w=M^c;for(let t=c;t;t&=t-1){const y=A[31-Math.clz32(t&-t)]&w;if(y&&!(y&(y-1)))c|=y;}}while(o!==c);if(c===M)best=k;}return best;};
const independent=A=>{
const n=A.length,neighbors=A.map(m=>Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1)), C=Array(n).fill(0),T=new Map();
function d(t,k){if(k===n)return [[0,0]];
const key=C.join('');if(T.has(key))return T.get(key);let legal=[],targets=[new Set,new Set];
for(let i=0;i<n;i++)if(C[i]){const r=neighbors[i].filter(j=>!C[j]);if(r.length===1)targets[C[i]-1].add(r[0]);}
for(let j=0;j<n;j++)if(!C[j])legal.push([j,targets[t].has(j),targets[1-t].has(j)]);
const safe=legal.some(([,own,opp])=>!own&&!opp);let best=Infinity,out=new Map;
for(const [j,own,opp] of legal){if(!own&&opp&&safe)continue;C[j]=t+1;
for(const z of d(1-t,k+1)){const p=z.slice();if(!own)p[t]++;if(p[t]<best){best=p[t];out=new Map}if(p[t]===best)out.set(p.join(','),p);}C[j]=0;}
const outA=[...out.values()];T.set(key,outA);return outA;
}return d(0,0).sort();
};
const assert=(p)=>{if(!p)throw Error("replay discrepancy");};
const T=[["path","path",4,4,5],["clique","star",5,6,9],["lollipop","star",5,6,8]];
for(const [f,g,n,m,z] of T){const a=join(make(f,n),make(g,m));assert(solve(a).z===z);assert(JSON.stringify(solve(a).out)===JSON.stringify(independent(a)));console.log(f,g,z);}
const a=[6,17,233,4,2,68,164,68]; const j=join(a,make("clique",3));
for(const [G,z,c] of [[a,4,2],[j,6,5],[mp([1,1,3,4]),7,7]]){assert(solve(G).z===z&&classical(G)===c);assert(JSON.stringify(solve(G).out)===JSON.stringify(independent(G)));console.log(G.length,z,c,solve(G).out);}
const r1=[];for(const [f] of families)for(const [g] of families){if(f>g)continue;const a=make(f,5),b=make(g,6);const A=solve(a),B=solve(b),J=solve(join(a,b));r1.push([f,g,J.z-A.z-B.z]);}
assert(r1.length===78&&r1.every(x=>x[2]>=0)&&r1.filter(x=>x[2]===0).length===2);
const R=[];function go(n,a,p){if(!n){if(p.length>=2){const r=solve(mp(p));R.push([p,r.z,r.out]);}return;}for(let k=a;k<=n;k++)go(n-k,k,p.concat(k));}for(let n=3;n<=11;n++)go(n,1,[]);
assert(R.length===182);for(const [p,z] of R)assert(z>=p.reduce((a,b)=>a+b)-2);
console.log("structured and multipartite controls",r1.length,R.length);
if(process.argv.includes("--screen")) {
 let x=2350387;const rand=()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return x>>>0},gaps=[0,0,0];for(let k=0;k<600;k++){const n=8+(k%3),d=[1,2,4,8,12,15][k%6],E=Array.from({length:n-1},(_,i)=>[rand()%(i+1),i+1]),A=graph(n,E.concat(kn(n).filter(()=>rand()%16<d))),z=classical(A),g=solve(A).z;gaps[g-z]=(gaps[g-z]||0)+1;}assert(gaps.join()==="521,78,1");
 x=2350387; for(let k=0;k<450;k++){const n=8+(k%4),E=Array.from({length:n-1},(_,i)=>[rand()%(i+1),i+1]);if(k%2) E.push([rand()%n,rand()%n]);const A=graph(n,E.filter(([a,b])=>a!==b));assert(solve(A).z-classical(A)<2);}
 console.log("density screen and tree screen",gaps,450);
}
