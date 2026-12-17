
function gen(reverse=false){
const n=256,N=n*n;let C=Array.from({length:n},(_,i)=>Array.from({length:4},(_,j)=>i>>2*j&3)), pc=C.map(a=>a.filter(Boolean).length);
let O=new Int32Array(N+1),E=[],B=new Int32Array(N);
function ok(a,b,c){for(let j=0;j<4;j++)if(!b[j]){if(reverse){let g=new Set([a[j],c[j],b[j-1]??0,b[j+1]??0]);if(!(g.has(1)&&g.has(2)&&g.has(3)))return false;}
else if(((1<<a[j])|(1<<c[j])|(1<<(b[j-1]??0))|(1<<(b[j+1]??0)))<14)return false;}return true;}
for(let a=0;a<n;a++)for(let b=0;b<n;b++){let i=a*n+b;O[i]=E.length;for(let c=0;c<n;c++)if(ok(C[a],C[b],C[c])){E.push(b*n+c);B[b*n+c]++;}}
O[N]=E.length;return {O,E:Int32Array.from(E),B,C,pc,n,N};
}
function potential({O,E,pc,n,N}){
let a=new Int16Array(N),b=new Int16Array(N),stats=[];
for(let l=0;l<100;l++){b.set(a);for(let i=0;i<N;i++){const w=pc[i%n]-2+a[i];for(let j=O[i];j<O[i+1];j++)if(w<b[E[j]])b[E[j]]=w;}
let d=0;for(let i=0;i<N;i++)d+=a[i]!==b[i];stats.push(d);[a,b]=[b,a];if(!d)return {a,stats};}throw Error('negative cycle or cap');
}

function slim(z,K){
let {O,E,pc,B,C,N}=z;let D=Array.from({length:N},()=>[]);let R=[];
const P=[[0,1,2,3],[0,1,3,2],[0,2,1,3],[0,2,3,1],[0,3,1,2],[0,3,2,1]];
const M=P.flatMap(p=>[0,1].map(r=>C.map(x=>(r?x.slice().reverse():x).reduce((a,v,i)=>a+(p[v]<<2*i),0))));
for(let i=0;i<N;i++){const a=i>>8,b=i&255;
if(pc[a]<2||pc[b]<2||pc[a]+pc[b]-4>K||!B[i]||O[i]===O[i+1])continue;
let V=[[],[],[]];
for(let j=O[i];j<O[i+1];j++){let v=E[j],c=v&255;if(O[v]<O[v+1]&&pc[c]+pc[b]-4<=K)V[pc[c]-2].push(v);}
if(V.every(x=>!x.length))continue;D[i]=V;
if(pc[a]>2&&pc[b]===2&&M.every(m=>(m[a]*256+m[b])>=i))R.push(i);
}
return {D,R};
}
function run(z,K,reverse=false){
let {D,R}=slim(z,K),{N,pc}=z,ans=[],counts=[];
if(reverse)R.reverse();
let stamp=new Int32Array((K+1)*N),ts=0;
for(let rt of R){
let S=[rt],seen=new Map(),seq=[];
for(let l=0;l<=90;l++){
let h=0;
for(let u of S)if(u%N===rt)h|=1<<((u/N)|0);
const k=S.slice().sort((a,b)=>a-b).join(",");
if(seen.has(k)){let x=seen.get(k);counts.push([x,l-x]);ans.push(seq);break;}
if(l===90)throw Error('cap');seen.set(k,l);seq.push(h);let T=[];++ts;
for(let u of S){let i=u%N,k=(u/N)|0;k+=pc[i&255]-2;let d=D[i];if(d.length)for(let j=0;j<=Math.min(2,K-k);j++)for(let v of d[j]){let w=v+k*N;if(stamp[w]!==ts)stamp[w]=ts,T.push(w);}}
S=T;
}
}
return {R,counts,ans};
}
function get(r,i){return r.ans.reduce((k,s,j)=>{let [a,p]=r.counts[j];return k|s[i<s.length?i:a+(i-a)%p];},0);}

function alt(){
 let C=Array.from({length:256},(_,c)=>Array.from({length:4},(_,j)=>(c>>2*j)&3)), n=256,N=n*n,pc=C.map(r=>r.reduce((a,x)=>a+!!x,0));
 let O=new Int32Array(N+1),B=new Int32Array(N),E=[];
 let good=C.flatMap((_,i)=>pc[i]>=2?[i]:[]);
 for(let a=0;a<n;a++)for(let b=0;b<n;b++){
  let i=a*n+b;O[i]=E.length;
  if(pc[a]<2||pc[b]<2)continue;
  const x=C[a],y=C[b],A=[];
  for(let j=0;j<4;j++){
    if(y[j]){A.push([0,1,2,3]);continue;}
    const used=new Set([x[j],y[j-1],y[j+1]]);
    const missing=[1,2,3].filter(c=>!used.has(c));
    if(missing.length>1)break;
    A.push(missing.length?missing:[0,1,2,3]);
  }
  if(A.length<4)continue;
  for(let w of A[3])for(let x of A[2])for(let y of A[1])for(let z of A[0]){
   let c=64*w+16*x+4*y+z;if(pc[c]<2)continue;
   let j=b*n+c;B[j]++;E.push(j);
  }
 }
 O[N]=E.length;
 return {C,n,N,pc,O,B,E:Int32Array.from(E),good};
}
function zlang(z){
 const {O,E,pc,N}=z;let D=new Map;
 for(let i=0;i<N;i++)if(pc[i>>8]===2&&pc[i&255]===2){
  let d=[];for(let j=O[i];j<O[i+1];j++)if(pc[E[j]&255]===2)d.push(E[j]);if(d.length)D.set(i,d);
 }
 let checks=0,maxPre=0,periods=new Set,good=new Set;
 for(let [rt] of D){let seen=new Map(),seq=[],S=new Set([rt]);
  for(let l=0;l<=80;l++){
   let k=[...S].sort((a,b)=>a-b).join(",");
   if(seen.has(k)){let x=seen.get(k),p=l-x;maxPre=Math.max(maxPre,x);periods.add(p);
    for(let i=3;i<60;i++)if(seq[i<l?i:x+(i-x)%p])good.add(i);
    checks++;break;
   }
   if(l===80)throw Error('zero cap');
   seen.set(k,l);seq.push(S.has(rt));S=new Set([...S].flatMap(i=>D.get(i)??[]));
  }
 }return {checks,maxPre,periods:[...periods].sort(),good:[...good].sort((a,b)=>a-b),edges:[...D.values()].flat().length};
}

function witness(z,n,cost){
 const {O,E,pc,C,N}=z;const {D,R}=slim(z,Math.max(cost,1));
 const seeds=cost?R:[...Array(N).keys()].filter(i=>pc[i>>8]===2&&pc[i&255]===2&&O[i]<O[i+1]);
 let stamp=new Int32Array((cost+1)*N),ts=0;
 for(let rt of seeds){
  let P=[],S=[rt];
  for(let l=0;l<n;l++){
   let M=new Int32Array((cost+1)*N),T=[];++ts;
   for(let u of S){let i=u%N,k=((u/N)|0)+pc[i&255]-2;
    if(k>cost||!D[i].length)continue;
    for(let d=0;d<=Math.min(2,cost-k);d++)for(let v of D[i][d]){
     let w=v+k*N;if(stamp[w]!==ts){T.push(w);stamp[w]=ts;M[w]=u;}
    }
   }P.push(M);S=T;if(!S.length)break;
  }
  let u=rt+cost*N;if(P.length===n&&S.includes(u)){
   let arr=[];for(let l=n-1;l>=0;l--){arr.push(u&255);u=P[l][u];}
   if(u!==rt)throw Error('reconstruct');
   return arr.reverse().map(i=>C[i].join(""));
  }
 }throw Error("no witness "+n);
}
function literal(arr,expected){
 let n=arr.length,w=0;for(let i=0;i<n;i++)for(let j=0;j<4;j++){
  const q=arr[i][j];if(q!=="0"){w++;continue;}
  let s=[arr[(i+1)%n][j],arr[(i+n-1)%n][j],arr[i][j-1],arr[i][j+1]];
  if(![..."123"].every(c=>s.includes(c)))throw Error('literal failure');
 }if(w!==expected)throw Error('weight');return w;
}

const w={"3":["0102","2201","3030"],"4":["0102","3030","1201","2030"],"5":["0202","3010","0203","1201","1030"],"6":["3030","0101","2020","0303","1010","0202"],"7":["0202","3010","0103","2020","0301","1201","1030"],"8":["0330","1201","1030","0202","3010","0203","1110","2002"],"9":["0102","3030","0201","1020","0303","2010","0302","1201","2030"],"10":["2010","0103","3020","0101","2030","0102","3010","0203","1010","0302"],"11":["0202","3010","0103","2020","0301","1020","0303","2010","0302","1201","1030"],"12":["3030","0101","2020","0303","1010","0202","3030","0101","2020","0303","1010","0202"],"13":["0202","3010","0103","2020","0301","1020","0303","2010","0102","3030","0201","1201","1030"],"14":["2010","0103","3020","0101","2030","0102","3030","0201","1030","0202","3010","0203","1010","0302"],"15":["0202","3010","0203","1010","0302","2010","0103","3020","0101","2030","0102","3010","0203","1201","1030"],"16":["2010","0103","3020","0101","2030","0102","3010","0203","1010","0302","2030","0101","3020","0203","1010","0302"],"17":["0202","3010","0103","2020","0301","1020","0203","3010","0102","2030","0101","3020","0103","2010","0302","1201","1030"],"18":["3030","0101","2020","0303","1010","0202","3030","0101","2020","0303","1010","0202","3030","0101","2020","0303","1010","0202"],"19":["0202","3010","0103","2020","0301","1020","0203","3010","0102","2030","0301","1020","0303","2010","0102","3030","0201","1201","1030"],"20":["2010","0103","3020","0101","2030","0102","3010","0203","1010","0302","2010","0103","3020","0101","2030","0102","3010","0203","1010","0302"],"21":["0202","3010","0103","2020","0301","1020","0203","3010","0102","2030","0101","3020","0103","2020","0301","1020","0303","2010","0302","1201","1030"],"22":["2010","0103","3020","0101","2030","0102","3010","0203","1010","0302","2010","0303","1020","0201","3030","0102","2030","0101","3020","0203","1010","0302"],"23":["0202","3010","0103","2020","0301","1020","0203","3010","0102","2030","0101","3020","0103","2010","0302","1030","0201","3020","0103","2010","0302","1201","1030"],"24":["3030","0101","2020","0303","1010","0202","3030","0101","2020","0303","1010","0202","3030","0101","2020","0303","1010","0202","3030","0101","2020","0303","1010","0202"],"25":["0202","3010","0103","2020","0301","1020","0203","3010","0102","2030","0101","3020","0103","2010","0302","1010","0203","3020","0101","2030","0102","3010","0203","1201","1030"],"26":["2010","0103","3020","0101","2030","0102","3010","0203","1010","0302","2010","0103","3020","0101","2030","0102","3010","0203","1010","0302","2030","0101","3020","0203","1010","0302"],"27":["0202","3010","0103","2020","0301","1020","0203","3010","0102","2030","0101","3020","0103","2010","0302","1010","0203","3010","0102","2030","0101","3020","0103","2010","0302","1201","1030"],"28":["2010","0103","3020","0101","2030","0102","3010","0203","1010","0302","2010","0103","3020","0201","1030","0302","2010","0303","1020","0201","3030","0102","2030","0101","3020","0203","1010","0302"],"29":["0202","3010","0103","2020","0301","1020","0203","3010","0102","2030","0101","3020","0103","2010","0302","1010","0203","3010","0102","2030","0301","1020","0303","2010","0102","3030","0201","1201","1030"],"30":["3030","0101","2020","0303","1010","0202","3030","0101","2020","0303","1010","0202","3030","0101","2020","0303","1010","0202","3030","0101","2020","0303","1010","0202","3030","0101","2020","0303","1010","0202"],"31":["0202","3010","0103","2020","0301","1020","0203","3010","0102","2030","0101","3020","0103","2010","0302","1010","0203","3010","0102","2030","0101","3020","0103","2020","0301","1020","0303","2010","0302","1201","1030"],"32":["2010","0103","3020","0101","2030","0102","3010","0203","1010","0302","2010","0103","3020","0101","2030","0102","3010","0203","1010","0302","2010","0303","1020","0201","3030","0102","2030","0101","3020","0203","1010","0302"]}, Q={"3":{"j":0,"cycle":["2010","0303","1020","0201","3030","0102"]},"5":{"j":0,"cycle":["3010","0103","2020","0301","1030","0202"]},"7":{"j":0,"cycle":["3010","0103","2020","0301","1030","0202"]},"9":{"j":0,"cycle":["3010","0203","1020","0301","2030","0102"]},"10":{"j":0,"cycle":["0103","3020","0201","1030","0302","2010"]},"11":{"j":0,"cycle":["3010","0103","2020","0301","1030","0202"]},"13":{"j":0,"cycle":["3010","0103","2020","0301","1030","0202"]},"14":{"j":0,"cycle":["0103","3020","0201","1030","0302","2010"]},"15":{"j":0,"cycle":["3010","0103","2020","0301","1030","0202"]},"17":{"j":0,"cycle":["3010","0103","2020","0301","1030","0202"]},"19":{"j":0,"cycle":["3010","0103","2020","0301","1030","0202"]}};
const a=gen(),b=alt();
if(a.E.length!==6998016||b.E.length!==6380685)throw Error('edge count '+a.E.length+' '+b.E.length);
for(let i=0;i<65536;i++){const X=a.pc[i>>8]>=2&&a.pc[i&255]>=2?Array.from(a.E.slice(a.O[i],a.O[i+1])).filter(v=>a.pc[v&255]>=2):[];
 const Y=Array.from(b.E.slice(b.O[i],b.O[i+1]));if(X.join()!==Y.join())throw Error('adjacency '+i);}
let A=run(a,2),B=run(b,2,true),Z=zlang(a),ZB=zlang(b);
if(JSON.stringify(Z)!==JSON.stringify(ZB)||Z.checks!==312||Z.edges!==504||A.R.length!==228||B.R.length!==228)throw Error('certificate count');
for(let r of [A,B])if(r.counts.some(([x,p])=>x>17||6%p))throw Error('positive periodicity');
if(Z.maxPre>17||Z.periods.some(p=>6%p))throw Error('zero periodicity');
function cost(n){return n===8?2:(n%2||n===4?1:0);}
for(let n=3;n<=59;n++){
 let want=(n===8?4:6);if(get(A,n)!==want||get(B,n)!==want)throw Error('positive '+n);
 if(Z.good.includes(n)!==(cost(n)===0))throw Error('zero '+n);
}
for(let n=3;n<=32;n++){literal(w[n],2*n+cost(n));}
for(let n of [3,5,7,10,14]){
 let C=Q[n].cycle, X=w[n],Y=[X[0],...C.slice(0,-1)];
 if(C.at(-1)!==X[0]||C.at(-2)!==X.at(-1))throw Error('pump anchor '+n);
 literal(Y,12);
 for(let k=0;k<=50;k++){const a=Array.from({length:k},()=>Y).flat().concat(X);literal(a,2*a.length+cost(n));}
}
for(let k=1;k<=50;k++){let a=Array.from({length:k},()=>w[6]).flat();literal(a,2*a.length);}
console.log('PASS 6,380,685 same graph edges; 228 positive and 312 zero anchors; all lengths via periods 2 and 6; 335 literal words.');
