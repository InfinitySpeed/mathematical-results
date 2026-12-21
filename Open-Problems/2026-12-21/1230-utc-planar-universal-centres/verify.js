// Execute with Node.js. Finite parity and page-model verifier.
function sem(n,all=true){
 const E=[];const id=Array.from({length:n},()=>Array(n).fill(-1));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){id[a][b]=id[b][a]=E.length;E.push([a,b]);}
 let candidates=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
   const Y=Array.from({length:n},(_,i)=>i).filter(v=>v!==a&&v!==b&&v!==c);
   const tri=(a,b,c,v)=> v<a||v>c?null:[id[a][c],v<b?id[a][b]:id[b][c]];
   for(const [a0,b0,c0] of [[a,b,c],[a,c,b],[b,c,a]]){
     const L=Y.map(v=>{const [l,m,h]=[a0,b0,v].sort((a,b)=>a-b);let t=tri(l,m,h,c0);
       const ii=Math.min(c0,v), jj=Math.max(c0,v), alt=(a0<ii&&ii<b0&&b0<jj)||(ii<a0&&a0<jj&&jj<b0);return {t,e:alt?[id[a0][b0],id[ii][jj]]:null};});
     candidates.push({C:[a0,b0,c0],type:1,L});
   }
   candidates.push({C:[a,b,c],type:0,L:Y.map(v=>({t:tri(a,b,c,v),e:null}))});
 }
 const eq=(b,e)=>((b>>e[0])^(b>>e[1]))&1;
 let bad=0,first=null,covered=0, hist={};const edgesCount=E.length;
 for(let b=0;b<1<<(edgesCount-1);b++){
  let valid=0;
  for(const z of candidates)if(z.L.every(({t,e})=>(t&&eq(b,t))||(e&&!eq(b,e)))){valid++;if(!all)break;}
  if(!valid){bad++;if(first===null)first=b;}else covered++;
  hist[valid]=(hist[valid]??0)+1;
 }
 return {n,bad,first,covered,hist,E,candidates};
}
function parity(n){
 const ids=new Map(), E=Array.from({length:n},()=>Array(n));let idx=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=0;c<n;c++)if(c!==a&&c!==b)ids.set([a,b,c].join(),idx++);
 const bit=(a,b,c)=>1n<<BigInt(ids.get([Math.min(a,b),Math.max(a,b),c].join()));
 const ws=(a,b,c,d)=>bit(a,b,d)^bit(a,c,d)^bit(b,c,d);
 const bs=(a,b,c,d)=>bit(a,b,c)^bit(a,b,d)^bit(c,d,a)^bit(c,d,b);
 const verts=Array.from({length:n},(_,i)=>i), M=[];
 let pairs=[], map=new Map;
 function norm(a,b,c,d){let h=[[a,b].sort((a,b)=>a-b),[c,d].sort((a,b)=>a-b)].sort((a,b)=>a[0]-b[0]);return h.flat().join();}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
  for(const [a0,b0,c0,d0] of [[a,b,c,d],[a,c,b,d],[a,d,b,c]]){map.set("e"+norm(a0,b0,c0,d0),M.length);M.push([bs(a0,b0,c0,d0), a0===a&&b0===c?1:0]);}
  for(const v of [a,b,c,d]){let [x,y,z]=[a,b,c,d].filter(w=>w!==v);map.set("t"+[x,y,z,v].join(),M.length);M.push([ws(x,y,z,v),0]);}
 }
 const basis=new Map();
 let mat=Array(idx).fill(0n),target=0n;
 M.forEach(([h,v],i)=>{if(v)target|=1n<<BigInt(i);for(let t=0;t<idx;t++)if(h>>BigInt(t)&1n)mat[t]|=1n<<BigInt(i);});
 let keys=[];
 for(let a of mat){let x=a;while(x){let b=x&-x;if(basis.has(b)){x^=basis.get(b);}else{basis.set(b,x);keys.push(x);break;}}}
 let checks=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
   const Y=verts.filter(x=>x!==a&&x!==b&&x!==c);
   checks.push({type:0,center:[a,b,c],tests:Y.map(v=>1n<<BigInt(map.get("t"+[a,b,c,v].join())))});
   for(const [a0,b0,c0] of [[a,b,c],[a,c,b],[b,c,a]])checks.push({type:1,center:[a0,b0,c0],tests:Y.map(v=>(1n<<BigInt(map.get("e"+norm(a0,b0,c0,v))))|(1n<<BigInt(map.get("t"+[[a0,b0,v].sort((a,b)=>a-b),c0].flat().join()))))});
 }
 return {target,keys,checks,len:M.length,M,idx};
}
function check({target,keys,checks}){
 let h=new Map,zero=0,first=null,N=1<<keys.length,s=target;
 for(let a=0;a<N;a++){if(a)s^=keys[31-Math.clz32(a&-a)];let f=0;for(let c of checks)if(c.tests.every(b=>(b&s)!==0n))f++;
 h.set(f,(h.get(f)??0)+1);if(!f){zero++;if(first===null)first=s.toString(16);}}
 return {N,zero,first,h:[...h].sort((a,b)=>a[0]-b[0])};
}
function literal1230(n,E,b,oneList=null){
 let map=Array.from({length:n},()=>Array(n).fill(false));E.forEach(([a,c],i)=>map[a][c]=map[c][a]=(b>>i&1)!==0);
 const V=Array.from({length:n},(_,i)=>i);
 const xIn=(s,v)=>{
  if(s.length===1)return s[0]===v;
  if(s.length===2)return false;
  const [a,c,d]=s.slice().sort((x,y)=>x-y);if(v<=a||v>=d)return false;
  const edge=v<c?[a,c]:[c,d];return map[a][d]!==map[edge[0]][edge[1]];
 };
 const ei=(L,R)=>{if(!L.length||!R.length)return false;
 if(L.length===1)return xIn(R,L[0]);if(R.length===1)return xIn(L,R[0]);const a=[...L,...R].sort((x,y)=>x-y);
 return L.includes(a[0])===L.includes(a[2])&&map[L[0]][L[1]]===map[R[0]][R[1]];};
 const yes=[];
 for(let a=0;a<n;a++)for(let c=a+1;c<n;c++)for(let d=c+1;d<n;d++){
 const C=[a,c,d],X=V.filter(x=>!C.includes(x));for(const R of [[],[a],[c],[d]]){
 const L=C.filter(x=>!R.includes(x));if(X.every(v=>ei([...L,v],R)||ei(L,[...R,v])))yes.push([L,R]);}}
 return yes;
}
const page=[4,5,6,7].map(n=>{const {bad,covered,hist}=sem(n);if(bad)throw Error("page");return {n,bad,covered,hist};});
const aff=[4,5].map(n=>check(parity(n)));if(aff[1].N!==1048576||aff[1].zero||aff[1].h[0][0]!==5)throw Error("parity");
const E=[];for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)E.push([a,b]);
if(literal1230(8,E,3312152).length)throw Error("published example");
const e5=sem(5).E;if(literal1230(5,e5,0).length!==5)throw Error("sharp");
globalThis.checked={page,aff};console.log(JSON.stringify(globalThis.checked,null,2));
