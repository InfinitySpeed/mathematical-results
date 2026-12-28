"use strict";
function pop(x){let c=0;while(x){x&=x-1n;c++;}return c;}
function ball2(n){let map=new Map(),id=Array.from({length:n},(_,i)=>i);function add(a){map.set(a.join(","),a);}add(id);
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){let b=id.filter(i=>i!==x&&i!==y);for(let i=0;i<n-1;i++){let q=b.slice();q.splice(i,0,x);for(let j=0;j<n;j++){let a=q.slice();a.splice(j,0,y);add(a);}}}
 let ps=[...map.values()];return ps;}
function dist(a,b){let n=a.length,p=Array(n);b.forEach((x,i)=>p[x]=i);let t=[];for(let x of a){let y=p[x],l=0,h=t.length;while(l<h){let m=(l+h)>>1;if(t[m]<y)l=m+1;else h=m;}t[l]=y;}return n-t.length;}
function encoding(ps){let n=ps[0].length,edges=[],incident=Array(n).fill(0n);for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){let b=1n<<BigInt(edges.length);edges.push([u,v,b]);incident[u]|=b;incident[v]|=b;}
 let edgeMap=new Map(edges.map(([u,v,b])=>[b,[u,v]])),all=(1n<<BigInt(edges.length))-1n,not=incident.map(x=>all^x);
 function star(e){if(!e)return true;let [u,v]=edgeMap.get(e&-e);return !(e&not[u])||!(e&not[v]);}
 function cover2(e){if(!e)return true;let [u,v]=edgeMap.get(e&-e);return star(e&not[u])||star(e&not[v]);}
 function enc(a){let p=Array(n);a.forEach((x,i)=>p[x]=i);let m=0n;for(let [u,v,b] of edges)if(p[u]>p[v])m|=b;return m;}
 return {codes:ps.map(enc),edges,incident,not,star,cover2,enc};}
function adjacency(n){let ps=ball2(n),E=encoding(ps),N=ps.length,A=Array(N).fill(0n),bits=Array.from({length:N},(_,i)=>1n<<BigInt(i)),edge=0,independent=0;
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(E.cover2(E.codes[i]^E.codes[j])){A[i]|=bits[j];A[j]|=bits[i];edge++;}
 return {ps,E,N,A,bits,edge};}
function lifts(n,data){let {ps,E,N,bits}=data,L=[];
 for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){let m=E.incident[u]|E.incident[v],I=0n;for(let i=0;i<N;i++)if((E.codes[i]&~m)===0n)I|=bits[i];L.push({type:"cylinder",u,v,I});}
 for(let c=0;c<N;c++)if(E.star(E.codes[c])){let I=0n;for(let i=0;i<N;i++)if(E.star(E.codes[i]^E.codes[c]))I|=bits[i];L.push({type:"ball",c,I});}
 return L;}
function solve(n,data,L,{goal=0,cap=1e8,stopOnGoal=false}={}){
 let {N,A,bits,ps}=data,all=(1n<<BigInt(N))-1n,maskToIndex=new Map(bits.map((b,i)=>[b,i])),nodes=0,branches=0,colors=0,best=0,witness=[],complete=true,limit=false;
 // Sorting vertices into independent color classes gives valid clique bound.
 function colorSort(P){let v=[],bound=[],c=0;while(P){c++;let Q=P;while(Q){let bit=Q&-Q,i=maskToIndex.get(bit);v.push(i);bound.push(c);P^=bit;Q&=~(A[i]|bit);}}colors++;return [v,bound];}
 function update(S){if(S.length>best){best=S.length;witness=S.slice();if(stopOnGoal&&best>=goal)limit=true;}}
 function expand(P,S){if(limit)return;if(++nodes>cap){complete=false;limit=true;return;}if(S.length+pop(P)<=best)return;let [v,bound]=colorSort(P);for(let j=v.length-1;j>=0;j--){if(S.length+bound[j]<=best||limit)return;let i=v[j],b=bits[i];if(!(P&b))continue;S.push(i);let Q=P&A[i];if(Q)expand(Q,S);else update(S);S.pop();P^=b;}}
 function cross(P,S,H){if(limit)return;if(++nodes>cap){complete=false;limit=true;return;}if(S.length+pop(P)<=best)return;if(!H.length){update(S);expand(P,S);return;}let [v,bound]=colorSort(P);if(S.length+(bound.at(-1)||0)<=best)return;
 // choose a remaining lift requiring the fewest outsiders.
 let chosen=-1,O=0n,minimum=1e9;for(let h of H){let q=P&~L[h].I,sz=pop(q);if(!sz)return;if(sz<minimum){minimum=sz;chosen=h;O=q;}}
 // order outsiders by number of lifts escaped, with high degree first.
 let list=[];while(O){let bit=O&-O;O^=bit;let i=maskToIndex.get(bit),left=H.filter(h=>L[h].I&bit);list.push({i,bit,left,score:left.length});}
 list.sort((a,b)=>a.score-b.score||pop(P&A[b.i])-pop(P&A[a.i]));
 for(let o of list){if(limit)return;if(!(P&o.bit))continue;branches++;S.push(o.i);cross(P&A[o.i],S,o.left);S.pop();P^=o.bit;}
 }
 cross(all^1n,[0],L.map((_,i)=>i));return {n,best,witness:witness.map(i=>ps[i]),nodes,branches,colors,complete,limit};
}
function permutations(a){if(!a.length)return [[]];return a.flatMap((x,i)=>permutations(a.filter((_,j)=>i!==j)).map(y=>[x,...y]));}
let pair=0,centerCounts=[];
for(let n=3;n<=6;n++){let all=permutations(Array.from({length:n},(_,i)=>i)),id=all[0],ones=all.filter(p=>dist(id,p)<=1),max=0,ds=0;
for(let b of all)if(dist(id,b)===2){let c=0;for(let p of ones){pair++;if(dist(b,p)<=1)c++;}if(c>max)max=c;ds++;}if(max!==4)throw Error("center max");centerCounts.push({n,ds,ones:ones.length,max});}
let seed=8073;function rnd(x){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>7)%x;}
function shuffle(a){let p=a.slice();for(let i=p.length-1;i>0;i--){let j=rnd(i+1),z=p[i];p[i]=p[j];p[j]=z;}return p;}
function insert(a,x,j){let p=a.slice();p.splice(j,0,x);return p;}
let lineCases=0,lineChecks=0,partial=0,minCovers=0,graphCases=0,kernelCases=0;
for(let n=4;n<=16;n++)for(let t=0;t<80;t++){let P=shuffle(Array.from({length:n-1},(_,i)=>i)),rho=shuffle(Array.from({length:n},(_,i)=>i)),q=dist(P,rho.filter(x=>x!==n-1)); // labels 0..n-2
let count=0;for(let j=0;j<n;j++){let d=dist(insert(P,n-1,j),rho);lineChecks++;if(d<=q)count++;if(d>q+1)throw Error("metric");}if(count>Math.min(n,2*q+1))throw Error("line bound");if(count<n)partial++;lineCases++;
if(n<=12){let rest=rho.filter(x=>x!==n-1),idx=Array(n-1);rest.forEach((x,i)=>idx[x]=i);let e=[];for(let i=0;i<n-1;i++)for(let j=i+1;j<n-1;j++)if(idx[P[i]]>idx[P[j]])e.push((1<<P[i])|(1<<P[j]));
let all=[];for(let m=0;m<1<<(n-1);m++)if(m.toString(2).replaceAll("0","").length===q&&e.every(s=>s&m))all.push(m);let u=all.reduce((a,b)=>a|b,0);if(u.toString(2).replaceAll("0","").length>2*q)throw Error("union");minCovers+=all.length;
let C=all[0]??0,W=C;for(let v=0;v<n-1;v++)if(C>>v&1){let near=e.filter(E=>E>>v&1).slice(0,q+1);for(let E of near)W|=E;}let er=e.filter(E=>(E&W)===E);
for(let m=0;m<1<<(n-1);m++)if((m&~W)===0&&m.toString(2).replaceAll("0","").length<=q&&er.every(E=>E&m)){if(!e.every(E=>E&m))throw Error("kernel");kernelCases++;}graphCases++;
}}
let gapCases=0,gapPairs=0,gapLineTests=0,gapOut=0,gapProjection=0;
function gap(n,g){let T=Array.from({length:n-3},(_,i)=>i),S=[n-3,n-2,n-1],map=new Map;for(let a of S){let rest=S.filter(x=>x!==a);for(let b of [rest,rest.slice().reverse()]){let P=T.slice();P.splice(g,0,...b);for(let i=0;i<n;i++){let q=insert(P,a,i);map.set(q.join(","),q);}}}return [...map.values()];}
for(let n=4;n<=22;n++)for(let g=0;g<=n-3;g++){let F=gap(n,g);if(F.length!==6*(n-2))throw Error("gap size");let E=encoding(F),id=F[0],c=E.codes[0],union=0n;for(let p of E.codes)union|=p^c;if(E.cover2(union))throw Error("gap cylinder");for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){gapPairs++;if(!E.cover2(E.codes[i]^E.codes[j])||dist(F[i],F[j])>2)throw Error("gap distance");}
let centers=new Map;for(let i=0;i<n;i++)for(let j=0;j<n;j++){let P=id.filter((_,k)=>k!==i),q=insert(P,id[i],j);centers.set(q.join(","),q);}for(let p of centers.values()){gapOut++;if(F.every(q=>dist(p,q)<=1))throw Error("gap unit");}
let S=[n-3,n-2,n-1],T=Array.from({length:n-3},(_,i)=>i);
for(let a of S){let P=F.filter(p=>{let x=p.filter(v=>v!==a);let idx=x.filter(v=>S.includes(v)).map(v=>x.slice(0,x.indexOf(v)).filter(w=>!S.includes(w)).length);return idx.every(v=>v===g);});let bases=new Set(P.map(p=>p.filter(v=>v!==a).join(",")));if(bases.size!==2)throw Error("line");gapLineTests+=P.length;}
for(let x of T){let p=new Set(F.map(q=>q.filter(v=>v!==x).join(",")));if(p.size!==6*(n-3))throw Error("gap deletion");gapProjection++;}
gapCases++;}
console.log(JSON.stringify({pair,centerCounts,lineCases,lineChecks,partial,minCovers,graphCases,kernelCases,gapCases,gapPairs,gapLineTests,gapOut,gapProjection}));