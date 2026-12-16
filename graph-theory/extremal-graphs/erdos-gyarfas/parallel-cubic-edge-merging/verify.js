'use strict';
const text=x=>console.log(JSON.stringify(x));
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
let z=99262811;const rnd=n=>{z=(Math.imul(z,1664525)+1013904223)|0;return (z>>>0)%n};
function adj(n,E){let A=Array.from({length:n},()=>[]);for(let [x,y] of E){assert(x!==y&&!A[x].includes(y),'simple');A[x].push(y);A[y].push(x)}return A;}
const edges=A=>A.flatMap((l,i)=>l.filter(j=>i<j).map(j=>[i,j]));
function lift(k){let E=[];for(let i=0;i<7;i++)for(let d of [0,1,3]){let p=Array.from({length:k},(_,j)=>j);for(let t=k-1;t>0;t--){let r=rnd(t+1);[p[r],p[t]]=[p[t],p[r]]}for(let t=0;t<k;t++)E.push([i*k+t,7*k+((i+d)%7)*k+p[t]]);}return adj(14*k,E);}
function ball(A,uv){let s=new Set(uv),q=[...uv];for(let j=0;j<3;j++){q=q.flatMap(v=>A[v]).filter(v=>!s.has(v)&&(s.add(v),true));}return s;}
function petersen(k){let B=[];for(let i=0;i<5;i++)B.push([i,(i+1)%5],[i,i+5],[i+5,(i+2)%5+5]);let E=[];for(let [x,y] of B){let p=Array.from({length:k},(_,j)=>j);for(let t=k-1;t>0;t--){let r=rnd(t+1);[p[r],p[t]]=[p[t],p[r]]}for(let t=0;t<k;t++)E.push([x*k+t,y*k+p[t]]);}return adj(10*k,E);}
function choose(A){let E=edges(A),F=[];let W=E.length,mx=0;while(E.length){let e=E[rnd(E.length)],s=ball(A,e),p=E.length;F.push(e);E=E.filter(([x,y])=>!s.has(x)&&!s.has(y));mx=Math.max(mx,p-E.length);}assert(F.length*61>=W&&mx<=61,'packing');return {F,mx};}
function cycles(A,max,visit){
 let take=new Uint8Array(A.length),path=[];
 for(let s=0;s<A.length;s++){take[s]=1;path.push(s);
 function dfs(v){for(let w of A[v])if(w===s){if(path.length>=3&&path[1]<v)visit(path);}else if(w>s&&!take[w]&&path.length<max){take[w]=1;path.push(w);dfs(w);path.pop();take[w]=0;}}
 dfs(s);path.pop();take[s]=0;}
}
function key(c){let j=c.indexOf(Math.min(...c));let x=c.slice(j).concat(c.slice(0,j));if(x[1]>x.at(-1))x=[x[0],...x.slice(1).reverse()];return x.join(',');}
function ij(a,b){return a+','+b;}
let totals={graphs:0,patches:0,multi:0,control_original_cycles:0,quotient_cycles:0,eligible_original:0,multiple_switch:0,removed:0,packing_max_eliminated:0,nonbipartite_inputs:0,added_edges:0};
for(let rep=0;rep<60;rep++){
 const k=rep<5?1:rep<24?2:3,A=rep<34?lift(k):petersen(k),{F,mx}=choose(A);
 if(rep>=34){let color=A.map(()=>-1),odd=false;for(let u=0;u<A.length;u++)if(color[u]<0){let q=[u];color[u]=0;for(let i=0;i<q.length;i++)for(let v of A[q[i]])if(color[v]<0){color[v]=1-color[q[i]];q.push(v);}else if(color[v]===color[q[i]])odd=true;}if(odd)totals.nonbipartite_inputs++;}
 if(rep>=50){let near=new Set(F.flatMap(([u,v])=>[u,v,...A[u],...A[v]]));for(let l=0;l<25;l++){let u=rnd(A.length),v=rnd(A.length);if(u===v||near.has(u)||near.has(v)||A[u].includes(v))continue;if(A[u].some(x=>A[x].some(y=>y!==u&&A[y].includes(v))))continue;A[u].push(v);A[v].push(u);totals.added_edges++;}}let pair=new Map,avoid=new Set,pre=new Map,pi=Array(A.length).fill(-1),Q=[];
 for(let [u,v] of F){avoid.add(ij(u,v));avoid.add(ij(v,u));for(let [c,w] of [[u,v],[v,u]]){let ns=A[c].filter(x=>x!==w);assert(ns.length===2,'cubic');const id=Q.length;Q.push([]);pair.set(c,[id,...ns]);for(let t of [c,...ns]){assert(pi[t]===-1,'disjoint');pi[t]=t===c?-2:id;}}}
 for(let i=0;i<A.length;i++)if(pi[i]===-1){pi[i]=Q.length;Q.push([]);}
 for(let [x,y] of edges(A))if(pi[x]>=0&&pi[y]>=0){let a=pi[x],b=pi[y];assert(a!==b&&!Q[a].includes(b),'inherited edges unique');Q[a].push(b);Q[b].push(a);pre.set(ij(a,b),[x,y]);pre.set(ij(b,a),[y,x]);}
 assert(Q.length===A.length-4*F.length,'order');
 const deg=Q.map(()=>0);for(let x=0;x<A.length;x++)if(pi[x]>=0)deg[pi[x]]+=A[x].length-(pi[x]<2*F.length?1:0);
 assert(Q.every((a,j)=>a.length===deg[j]&&a.length>=3&& (j>=2*F.length||a.every(k=>k>=2*F.length))),'degree and independence');
 let seen=new Set;const cap=8;
 cycles(Q,cap,c=>{let d=[],s=0;for(let i=0;i<c.length;i++){
    let u=c[i],prev=c[(i+c.length-1)%c.length],v=c[(i+1)%c.length],x=pre.get(ij(prev,u))[1],y=pre.get(ij(u,v))[0];d.push(x);if(x!==y){let e=[...pair.entries()].find(([t,ns])=>ns[0]===u);assert(e,'switch');d.push(e[0],y);s++;}}
 assert(new Set(d).size===d.length&&d.every((x,j)=>A[x].includes(d[(j+1)%d.length])),'literal lift');
 assert(d.length===c.length+2*s&&2*s<=c.length,'length');let K=key(d);assert(!seen.has(K),'unique');seen.add(K);totals.quotient_cycles++;if(s>1)totals.multiple_switch++;
 });
 cycles(A,2*cap,c=>{totals.control_original_cycles++;
   if(c.some((x,i)=>avoid.has(ij(x,c[(i+1)%c.length]))))return;
   let q=c.filter(x=>pi[x]!==-2).map(x=>pi[x]);q=q.filter((u,i)=>u!==q[(i+q.length-1)%q.length]);
   if(q.length<3||q.length>cap||new Set(q).size!==q.length)return;
   assert(seen.delete(key(c)),'reverse lifted cycle');totals.eligible_original++;
 });
 assert(seen.size===0,'reverse complete');totals.graphs++;totals.patches+=F.length;if(F.length>1)totals.multi++;
 totals.removed+=A.length-Q.length;totals.packing_max_eliminated=Math.max(totals.packing_max_eliminated,mx);
}
text(totals)
