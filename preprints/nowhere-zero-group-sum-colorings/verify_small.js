// Independent group-sum labeling construction: Node.js v18+; no dependencies.
// Verified in hosted JavaScript isolate Dec 22, 2026.
// Run: node verify_small.js
function gp(mod){
 let n=mod.reduce((a,b)=>a*b,1),a=Array.from({length:n},(_,i)=>{let x=[];for (let m of mod){x.push(i%m);i=Math.floor(i/m)}return x});
 let enc=x=>x.reduceRight((s,v,i)=>s*mod[i]+v,0);
 let plus=(i,j)=>enc(a[i].map((v,k)=>(v+a[j][k])%mod[k]));
 let neg=i=>enc(a[i].map((v,k)=>(mod[k]-v)%mod[k]));return{n,plus,neg};
}
function quotient(B,h){let ids=Array(B.n).fill(-1), reps=[];for(let i=0;i<B.n;i++)if(ids[i]<0){ids[i]=ids[B.plus(i,h)]=reps.length; reps.push(i)}
 return {n:reps.length,plus:(i,j)=>ids[B.plus(reps[i],reps[j])],neg:i=>ids[B.neg(reps[i])],ids,reps};
}
function color(n,E){for(let k=1;k<=n;k++){let p=Array(n).fill(-1); function dfs(i){if(i===n)return true;for(let j=0;j<k;j++){
 if(!E.some(([u,v])=>u===i&&p[v]===j||v===i&&p[u]===j)){p[i]=j;if(dfs(i+1))return true;p[i]=-1}
 }return false}if(dfs(0))return[k,p]}}
function connectivity(n,E,skip=-1,only=null){let parent=Array(n).fill(-1),parEdge=Array(n).fill(-1),order=[],seen=Array(n).fill(false),component=Array(n).fill(-1);let c=0;for(let u=0;u<n;u++)if(!seen[u]){let Q=[u];seen[u]=true;component[u]=c;for(let s=0;s<Q.length;s++){let v=Q[s];order.push(v);E.forEach(([a,b],t)=>{if(t===skip||only&&!only[t])return;let w=a===v?b:b===v?a:-1;if(w>=0&&!seen[w]){seen[w]=true;component[w]=c;parent[w]=v;parEdge[w]=t;Q.push(w)}})}c++}return{parent,parEdge,order,component,c}}
function sums(n,E,f,G){let q=Array(n).fill(0); E.forEach(([u,v],i)=>{q[u]=G.plus(q[u],f[i]);q[v]=G.plus(q[v],f[i])});return q}
function run(n,E,c,p0,B,h){let A=quotient(B,h),p=p0.slice(), S=connectivity(n,E),side=Array(n).fill(0); for(let v of S.order)if(S.parent[v]>=0)side[v]=1-side[S.parent[v]];
 let d=p.reduce((s,v)=>A.plus(s,v),0), z=Array.from({length:A.n},(_,j)=>A.plus(j,j)), q=p.slice(),chosen=-1,center=-1;
 if(c===2){let x=side.map((v,i)=>v===0?i:-1).filter(i=>i>=0),y=side.map((v,i)=>v===1?i:-1).filter(i=>i>=0);let t=x.length%2===0?x:y.length%2===0?y:x.length>=3?x:y;q=Array(n).fill(0);let i=0;if(t.length%2){let j=1;while(j===A.neg(1))j++;q[t[0]]=1;q[t[1]]=j;q[t[2]]=A.neg(A.plus(1,j));i=3}for(;i<t.length;i+=2){q[t[i]]=1;q[t[i+1]]=A.neg(1)}}
 else if(!z.includes(d)){let a=0;while(A.plus(a,A.neg(d))===0)a++;let b=A.plus(a,A.neg(d));if(b>=c){q[p.indexOf(a)]=b}else{
 let dd=0;while(dd===a||dd===b)dd++;
 // independently select any nonbridge a-d edge (existence shown by chromatic component)
 chosen=E.findIndex(([u,v],i)=>((p[u]===a&&p[v]===dd)||(p[v]===a&&p[u]===dd))&&connectivity(n,E,i).c===1);
 if(chosen<0)throw Error("no cycle a-d edge");
 center=p[E[chosen][0]]===a?E[chosen][0]:E[chosen][1]; q[center]=b;}}
 let target=q.slice(),f=Array(E.length).fill(0), D=target.reduce((s,v,i)=>A.plus(s,side[i]?A.neg(v):v),0); if(D!==0){let i=E.findIndex(([u,v])=>side[u]===side[v]); if(i<0)throw Error("tree balance"); let [u,v]=E[i]; let e=z.indexOf(side[u]?A.neg(D):D);if(e<0)throw Error("no half");f[i]=e;target[u]=A.plus(target[u],A.neg(e));target[v]=A.plus(target[v],A.neg(e))}
 for(let v of S.order.slice().reverse())if(S.parent[v]>=0){f[S.parEdge[v]]=target[v];target[S.parent[v]]=A.plus(target[S.parent[v]],A.neg(target[v]));}
 if(sums(n,E,f,A).some((x,i)=>x!==q[i]))throw Error("q mismatch");
 let conflicts=E.filter(([u,v])=>q[u]===q[v]);
 if(conflicts.length&&f[chosen]===0){let j=z.findIndex((x,i)=>i&&x===0),[u,v]=E[chosen];
 // independent BFS path u->v avoiding chosen
 let Q=[u],par=Array(n).fill(-1),edge=Array(n).fill(-1);par[u]=u;
 for(let s=0;s<Q.length;s++) E.forEach(([a,b],i)=>{if(i===chosen)return;let w=a===Q[s]?b:b===Q[s]?a:-1;if(w>=0&&par[w]<0){par[w]=Q[s];edge[w]=i;Q.push(w)}});
 if(par[v]<0)throw Error("no cycle");f[chosen]=j;while(v!==u){f[edge[v]]=A.plus(f[edge[v]],j);v=par[v]}
 }
 let F=f.map(i=>i?A.reps[i]:h);
 if(conflicts.length){let w=sums(n,E,F,B),bit=Array(n).fill(-1);bit[center]=0;for(let [u,v] of conflicts){let x=u===center?v:u;bit[x]=+(w[x]===w[center])}
 let T=connectivity(n,E,-1,f.map(x=>!!x)),left=bit.slice();for(let i=0;i<T.c;i++){let vs=T.order.filter(v=>T.component[v]===i),sum=vs.reduce((s,v)=>s^(bit[v]===1),0),free=vs.filter(v=>bit[v]<0);if(!free.length&&vs.some(v=>bit[v]>=0))throw Error("no free");for(let v of free)bit[v]=0;if(sum)bit[free[0]]=1}
 for(let v of T.order.slice().reverse())if(T.parent[v]>=0&&bit[v]){let i=T.parEdge[v];F[i]=B.plus(F[i],h);bit[T.parent[v]]^=1}
 }
 let w=sums(n,E,F,B);if(F.some(x=>!x)||E.some(([u,v])=>w[u]===w[v]))throw Error("final failed");return conflicts.length>0
}
let count=0,graphs=0,repair=0,edgeChecks=0,groups=[[6],[8],[4,2],[2,2,2],[10],[12],[6,2],[16],[8,2],[4,4],[4,2,2],[2,2,2,2]].map(gp);
for(let n=3;n<=5;n++){
 let all=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)all.push([i,j]);
 for(let mask=0;mask<(1<<all.length);mask++){let E=all.filter((x,i)=>mask>>i&1);if(connectivity(n,E).c!==1)continue;graphs++;let [c,p]=color(n,E);for(let B of groups)if(B.n/2>=Math.max(3,c))for(let h=1;h<B.n;h++)if(B.plus(h,h)===0){repair+=run(n,E,c,p,B,h);count++;edgeChecks+=E.length}}
}
console.log(JSON.stringify({graphs,count,repair,edgeChecks,method:"all involution quotients over 12 groups; independent JS spanning-forest implementation"}));

