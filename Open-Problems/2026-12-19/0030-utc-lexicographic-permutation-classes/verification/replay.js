
const rng=(()=>{let s=791331;return n=>((s=(Math.imul(s,1664525)+1013904223)>>>0)%n)})();
const std=p=>p.map(x=>1+p.filter(y=>y<x).length).join('');
function *comp(n,k,lo=0){if(k===1){if(n>=lo)yield [n];return}for(let j=lo;j<=n-lo*(k-1);j++)for(const p of comp(n-j,k-1,lo))yield [j,...p]}
function *prod(A,i=0,X=[]){if(i===A.length){yield X.slice();return}for(const v of A[i]){X.push(v);yield*prod(A,i+1,X);X.pop()}}
function *perms(n){const p=[],a=Array(n).fill(false);function *go(){if(p.length===n){yield p.slice();return}for(let j=0;j<n;j++)if(!a[j]){a[j]=true;p.push(j+1);yield*go();p.pop();a[j]=false}}yield*go()}
function *choices(n,k,i=0,X=[]){if(!k){yield X.slice();return}for(let j=i;j<=n-k;j++){X.push(j);yield*choices(n,k-1,j+1,X);X.pop()}}
function contains(p,b){for(const X of choices(p.length,b.length))if(std(X.map(i=>p[i]))===b)return true;return false}
function compile(patterns,extra=[]){
 const patternsAll=[...new Set(['1',...patterns.flatMap(s=>{const p=[...s].map(Number);return p.flatMap((_,i)=>p.slice(i).map((_,j)=>std(p.slice(i,i+j+1))))})])];
 const bit=new Map(patternsAll.map((p,i)=>[p,1n<<BigInt(i)]));
 const roots=[[1,2],[2,1],...extra.map(s=>[...s].map(Number))].map((s,ind)=>{
   const kind=Math.min(ind+1,3), tests=patternsAll.map(p=>{
     const v=[...p].map(Number),hits=[];
     for(const C of comp(v.length,s.length)){
       let start=0, pieces=[];
       for(let j=0;j<s.length;j++){pieces.push(v.slice(start,start+C[j]));start+=C[j]}
       let ok=true;for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++)
         for(const x of pieces[i])for(const y of pieces[j])if((x<y)!==(s[i]<s[j]))ok=false;
       if(ok)hits.push(pieces.map(x=>x.length?bit.get(std(x)):0n));
     }
     return hits;
   });
   const memo=new Map;
   return {s,kind,next(B){const k=B.join();if(memo.has(k))return memo.get(k);
     let mask=0n;for(let i=0;i<tests.length;i++)
       if(tests[i].some(h=>h.every((v,j)=>(v&B[j])===v)))mask|=bit.get(patternsAll[i]);
     memo.set(k,mask);return mask;
   }};
 });
 return {roots,bad:A=>A.reduce((b,p)=>b|bit.get(p),0n)};
}
const zero=n=>Array.from({length:n},()=>Array(n).fill(0n));
function chart(W,grammar,forbid,reverse=true){
 const n=W.length;if(!n)return {total:1n,d:[]}; const by=new Map,nodes=[],key=(m,a,b)=>[m,a,b].join();
 const node=(v,t,b,kids=[])=>{const x={v,t,b,kids,adj:0n};nodes.push(x);return x};
 const L=zero(n), F=grammar.bad(forbid);
 for(let m=1;m<=n;m++)for(let a=0;a+m<=n;a++)for(let b=0;b+m<=n;b++){
   let M=new Map;by.set(key(m,a,b),M);
   if(m===1){const x=node(BigInt(W[a][b]),0,1n);M.set('0;1',x);L[a][b]=x;continue}
   for(const R of grammar.roots)for(const C of comp(m,R.s.length,1)){
      const blocks=[];let x=a; for(let i=0;i<C.length;i++){
        let y=b;for(let j=0;j<C.length;j++)if(R.s[j]<R.s[i])y+=C[j];
        const D=[...by.get(key(C[i],x,y)).values()];
        blocks.push(i===0&&R.kind<3?D.filter(t=>t.t!==R.kind):D); x+=C[i];
      }
      for(const path of prod(blocks)){
         const bits=R.next(path.map(x=>x.b)), id=R.kind+';'+bits;
         if(!M.has(id))M.set(id,node(0n,R.kind,bits));
         const v=M.get(id);v.v+=path.reduce((z,x)=>z*x.v,1n);if(reverse)v.kids.push(path);
      }
   }
 }
 let total=0n;for(const x of by.get(key(n,0,0)).values())if(!(x.b&F)){total+=x.v;x.adj=1n;}
 if(reverse){
  for(let i=nodes.length-1;i>=0;i--){const x=nodes[i];if(!x.adj)continue;for(const term of x.kids)for(let j=0;j<term.length;j++){
    let w=x.adj;for(let k=0;k<term.length;k++)if(j!==k)w*=term[k].v;term[j].adj+=w;
  }}
  return {total,d:L.map(row=>row.map(x=>x.adj))};
 }
 return {total};
}
function lex(n,G,B,request,unrank=false){
 const W=Array.from({length:n},()=>Array(n).fill(1));let r=unrank?request:0n;const found=[];
 const T=solve(W,G,B,false).total;if(unrank&&(r<0n||r>=T))throw Error('range');
 for(let i=0;i<n;i++){
   const d=solve(W,G,B).d[i];let val=unrank?0:request[i];
   if(unrank){for(let j=0;j<n;j++){if(r<d[j]){val=j+1;break}r-=d[j]}}
   else for(let j=0;j<val-1;j++)r+=d[j];
   if(!val||!d[val-1])throw Error('not in class');
   found.push(val);for(let j=0;j<n;j++)W[i][j]=(j===val-1)?1:0;
 }
 return unrank?found:r;
}
function strongClass(p,extras){
 if(p.length<2)return true;const n=p.length, it=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<=n;b++){const s=p.slice(a,b);if(Math.max(...s)-Math.min(...s)===b-a-1)it.push([a,b]);}
 const included=([a,b],[c,d])=>c<=a&&b<=d;
 const strong=it.filter(U=>it.every(V=>U[1]<=V[0]||V[1]<=U[0]||included(U,V)||included(V,U)));
 const pr=strong.filter(x=>x[1]-x[0]<n), max=pr.filter(U=>!pr.some(V=>U!==V&&included(U,V)));
 const q=std(max.map(([a,b])=>Math.min(...p.slice(a,b)))),inc=std([...Array(max.length)].map((_,i)=>i)),dec=[...inc].reverse().join('');
 return (q===inc||q===dec||extras.includes(q))&&max.every(([a,b])=>strongClass(p.slice(a,b),extras));
}
function direct(P,W){const d=zero(W.length);let total=0n;for(const p of P){
 const b=p.map((v,i)=>BigInt(W[i][v-1]));total+=b.reduce((x,y)=>x*y,1n);
 for(let i=0;i<p.length;i++){let x=1n;for(let j=0;j<p.length;j++)if(j!==i)x*=b[j];d[i][p[i]-1]+=x;}
}return {total,d}}
function assertEq(a,b,tag=''){const S=x=>JSON.stringify(x,(_,v)=>typeof v==='bigint'?v.toString():v);if(S(a)!==S(b))throw Error(tag+' '+S(a)+' '+S(b));}

function solve(W,G,B,reverse=true){if(B.includes('123')&&B.includes('321'))return direct(W.length>4?[]:[...perms(W.length)].filter(p=>!B.some(b=>contains(p,b))),W);return chart(W,G,B,reverse);}

const triples=['123','132','213','231','312','321'];
const G=compile(triples), extra=['2413'], H=compile(['132','2341','3412'],extra);
let strata=0,comparisons=0,triplesTest=0,roundtrips=0,shifts=0,prime=0,structure=0;
for(let n=1;n<=7;n++){
 const all=[...perms(n)];
 const P=all.filter(p=>!contains(p,'2413')&&!contains(p,'3142'));
 for(const p of all)if(n<=6){assertEq(strongClass(p,[]),P.some(x=>x.join()===p.join()),'strong-v-pattern');structure++}
 const S=all.map(p=>[p,triples.reduce((m,b,i)=>m+(contains(p,b)?1<<i:0),0)]);
 for(let mask=1;mask<64;mask++)if((mask&(mask-1))!==0){
  const B=triples.filter((_,i)=>mask>>i&1);
  const F=S.filter(x=>!(x[1]&mask)).map(x=>x[0]);const W=Array.from({length:n},()=>Array(n).fill(1));
  assertEq(solve(W,G,B,false).total,BigInt(F.length),'all bases '+n+' '+B.join());triplesTest++;
  if(n<=5&&F.length){for(const z of new Set([0,F.length>>1,F.length-1])){
    assertEq(lex(n,G,B,BigInt(z),true),F[z],'unrank');assertEq(lex(n,G,B,F[z]),BigInt(z),'rank');roundtrips++;
  }}
 }
 for(let z=0;z<12;z++){
   const W=Array.from({length:n},()=>Array.from({length:n},()=>rng(6)));
   const B=triples.filter(()=>rng(7)<2);
   assertEq(chart(W,G,B),direct(P.filter(p=>!B.some(b=>contains(p,b))),W),'weighted');
   strata++;comparisons+=1+n*n;
 }
 const U=all.filter(p=>strongClass(p,extra)&&!['132','2341','3412'].some(b=>contains(p,b)));
 for(let z=0;z<7;z++){
  const W=Array.from({length:n},()=>Array.from({length:n},()=>rng(5)-2));assertEq(chart(W,H,['132','2341','3412']),direct(U,W),'prime mixed');prime++;
 }
 if(n<=5)for(let k=0;k<6;k++){
  const W=Array.from({length:n},()=>Array.from({length:n},()=>rng(3))),i=rng(n),j=rng(n);
  const a=chart(W,G,[]); W[i][j]+=1;assertEq(chart(W,G,[],false).total-a.total,a.d[i][j],'increment');shifts++;
 }
}
const unrestrictedPrime=compile([],['2413']); const pcheck=[...perms(5)].filter(p=>strongClass(p,['2413']));
for(let n=4;n<=6;n++){
 const W=Array.from({length:n},()=>Array.from({length:n},()=>rng(7)-3));
 assertEq(chart(W,unrestrictedPrime,[]),direct([...perms(n)].filter(p=>strongClass(p,['2413'])),W),'active prime weighted');prime++;
}
assertEq(strongClass([2,4,1,3],['2413']),true);assertEq(strongClass([3,1,4,2],['2413']),false);
console.log(JSON.stringify({strata,comparisons,triplesTest,roundtrips,shifts,prime,structure,order5prime:pcheck.length}));
