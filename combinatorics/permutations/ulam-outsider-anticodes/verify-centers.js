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
let out=[];for(let n=3;n<=12;n++){let ps=ball2(n),E=encoding(ps),ones=[];for(let i=0;i<ps.length;i++)if(E.star(E.codes[i]))ones.push(i);let max=0,who=[],hist={};for(let i=0;i<ps.length;i++)if(!E.star(E.codes[i])){let c=0;for(let j of ones)if(E.star(E.codes[i]^E.codes[j]))c++;hist[c]=(hist[c]||0)+1;if(c>max){max=c;who=ps[i];}}out.push({n,N:ps.length,max,who,hist});}console.log(JSON.stringify(out));