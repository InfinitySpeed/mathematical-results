
const d=(a,b)=>Math.min((a-b+7)%7,(b-a+7)%7);
const A=new Map;
for(let a=1;a<7;a++)for(let b=1;b<7;b++)for(let c=1;c<7;c++)if(new Set([0,a,b,c]).size===4){
 const t=[d(0,b),d(0,c),d(a,b),d(a,c)];
 A.set([d(0,a),d(b,c),...t].join(),[d(0,a),d(b,c),...t]);
}
const ok=(a,b)=>a+b!==2&&a+b!==6&&Math.abs(a-b)!==1;

function types(p,q){
 const M=new Map,I=[],O=[];
 function tuples(V,n){if(!n)return [[]];return V.flatMap((x,i)=>tuples(V.filter((_,t)=>t!==i),n-1).map(a=>[x,...a]));}
 for(const L of tuples([0,1,2,3,4,5,6],p+1))for(const R of tuples([0,1,2,3,4,5,6].filter(x=>!L.includes(x)),q+1)){
 const z=[p?d(...L):0,q?d(...R):0,...L.flatMap(x=>R.map(y=>d(x,y)))];M.set(z.join(),z);
 }
 return [...M.values()].reverse();
}
function strip(k){
 const V=Array.from({length:k+1},(_,i)=>types(+(i>0),+(i<k)));
 let data=new Map,N=0;
 function rec(L){
 if(L.length===k+1){N++;
 const S=new Set;
 for(let q=0;q<1<<k;q++){let a=0,b=0,c=0;for(let i=0;i<=k;i++){let t=L[i][2+(i?((q>>(i-1))&1):0)*(i<k?2:1)+(i<k?(q>>i&1):0)];a+=t===1;b+=t===2;c+=t===3;}S.add([a,b,c].join());}
 let key=[...S].sort().join(';');if(!data.has(key))data.set(key,{S:[...S].map(z=>z.split(',').map(Number)),L});return;
 }
 for(let z of V[L.length])if(!L.length||ok(L.at(-1)[1],z[0]))rec([...L,z]);
 }
 rec([]);return {N,data:[...data.values()]};
}

function quick(w){
 const D=w.map(k=>strip(k)),left=w.reduce((s,x)=>s+x+1,0);let fail=0,all=0,pruned=0,ex;
 function rec(i,ss,L){
 
 if(i===D.length){
 for(const r of [8,16,32,64,128]){
  if(r<left)continue;
  const n=r-left, rest=[[0,n,0]];for(let b=0;b<=Math.min(2,n);b++)for(let c=0;c<=Math.min(2-b,n-b);c++)rest.push([n-b-c,b,c]);
  for(let [a,b,c] of rest){all++;if(ss.every(([u,v,z])=>{u+=a;v+=b;z+=c;return !literal(u,v,z);})){fail++;ex??={r,a,b,c,L};}}
 }return;
 }
 for(const v of D[i].data){
 const X=new Map;for(const x of ss)for(const y of v.S){const z=x.map((n,j)=>n+y[j]);X.set(z.join(),z);}
 rec(i+1,[...X.values()],[...L,v.L]);}
 }
 rec(0,[[0,0,0]],[]);return {w,N:D.map(x=>[x.N,x.data.length]),all,pruned,fail,ex};
}

const cache=new Map;
function literal(a,b,c){const key=[a,b,c].join();if(cache.has(key))return cache.get(key);
 const r=a+b+c;let S=1n;
 for(const [d,n] of [[1,a],[2,b],[3,c]])for(let i=0;i<n;i++)S|=S<<BigInt(7-2*d);
 const m=2*r+b+2*c, ans=[2*r,4*r].some(x=>x>=m&&(S>>BigInt(x-m)&1n));
 cache.set(key,ans);return ans;
}
function cycle(r,word){
 const D=[];
 let x=0;
 for(let i=0;i<r;i++){let p=+word[(i+r-1)%r],q=+word[i];
 const n=(p+1)+(q+1);
 for(let a=1;a<7;a++)for(let b=1;b<7;b++)for(let c=1;c<7;c++){
 let ar=p?(q?[0,a,b,c]:[0,a,b]):(q?[0,b,c]:[0,b]);
 if(new Set(ar).size!==n)continue;
 let L= p?[0,a]:[0],R=q?[b,c]:[b];
 let z=[p?d(0,a):0,q?d(b,c):0,...L.flatMap(x=>R.map(y=>d(x,y)))];
 D[i]??=new Map;D[i].set(z.join(),z);
 }
 }
 let count=0,fail=0,ex=null;
 function rec(L){
 if(L.length===r){
 if(word[r-1]==='1'&&!ok(L[r-1][1],L[0][0]))return;
 count++;
 for(let M=0;M<1<<r;M++){
  if(M&~x)continue;
  let b=0,c=0;for(let i=0;i<r;i++){let j=(i+r-1)%r,t=L[i][2+(M>>j&1)*(1+ +word[i])+(M>>i&1)];b+=t===2;c+=t===3;}
  let bad=!literal(r-b-c,b,c);
  if(!bad)return;
 }
 fail++;ex??=L;return;
 }
 const i=L.length;
 for(let t of D[i].values()){
 if(i&&word[i-1]==='1'&&!ok(L[i-1][1],t[0]))continue;
 rec([...L,t]);
 }
 }
 for(let i=0;i<r;i++)if(word[i]==='1')x|=1<<i;
 rec([]);return {word,count,fail,ex};
}

const text=x=>console.log(JSON.stringify(x));
for(const [w,n,f] of [["1100",4500,4],["1010",5625,28],["1110",30000,0],["1111",160032,0]]){
 const z=cycle(4,w);if(z.count!==n||z.fail!==f)throw Error(w);text(z);
}
for(const p of [[3],[2,2],[2,1,1]]){
 const v=quick(p);if(p.length===3?v.fail<1:v.fail!==0)throw Error(JSON.stringify(p));text(v);
}
text({literalProfiles:cache.size});
