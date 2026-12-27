
"use strict";
const assert=(x,s)=>{if(!x)throw Error(s)};
function patch(m){
 const n=2*m+6,A=0,B=1,C=2,X=n-3,Y=n-2,Z=n-1,v=(i,j)=>3+2*(i-1)+j;
 const E=[[A,B],[B,C],[C,A]],P=Array(n),h=m+5;
 P[A]=[0,h];P[B]=[-2*h,0];P[C]=[2*h,0];
 for(let i=1;i<=m;i++){let l=v(i,0),r=v(i,1);P[l]=[-1,m+3-i];P[r]=[1,m+3-i];E.push([l,r],[B,l],[C,r]);if(i<m)E.push([l,v(i+1,0)],[r,v(i+1,1)])}
 P[X]=[-1,m+3];P[Y]=[1,m+3];P[Z]=[0,m+4];
 E.push([X,v(1,0)],[Y,v(1,1)],[X,B],[Y,C],[X,A],[Y,A],[X,Z],[Y,Z],[Z,A]);
 const adj=Array.from({length:n},()=>[]);for(let [a,b] of E){assert(a!==b&&!adj[a].includes(b),"not simple");adj[a].push(b);adj[b].push(a)}
 return {m,n,E,P,adj,v,A,B,C,X,Y,Z};
}
const orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const on=(a,b,p)=>orient(a,b,p)===0&&(p[0]-a[0])*(p[0]-b[0])<=0&&(p[1]-a[1])*(p[1]-b[1])<=0;
function intersect(a,b,c,d){return orient(a,b,c)*orient(a,b,d)<0&&orient(c,d,a)*orient(c,d,b)<0||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b)}
const mod=(x,p)=>((x%p)+p)%p;
function inv(a,p){let t=0,y=1,b=p;while(a){let q=Math.floor(b/a);[b,a]=[a,b-q*a];[t,y]=[y,t-q*y]}assert(b===1,"nonunit");return mod(t,p)}
function solve(G,p){
 let N=G.n-3,A=Array.from({length:N},(_,i)=>{let a=Array(N+3).fill(0);a[i]=G.adj[i+3].length;for(let j of G.adj[i+3]){if(j<3)a[N+j]=1;else a[j-3]=p-1}return a});
 for(let j=0;j<N;j++){let i=j;while(i<N&&!A[i][j])i++;if(i===N)return null;[A[j],A[i]]=[A[i],A[j]];let u=inv(A[j][j],p);for(let l=j;l<N+3;l++)A[j][l]=mod(A[j][l]*u,p);for(let i=0;i<N;i++)if(i!==j){let c=A[i][j];if(c)for(let l=j;l<N+3;l++)A[i][l]=mod(A[i][l]-c*A[j][l],p)}}
 return [[1,0,0],[0,1,0],[0,0,1],...A.map(x=>x.slice(N))]
}
let cases=0,cuts=0,segmentPairs=0,vertexEdge=0,modRungs=0,modSolves=0,skips=0,oddHarmonic=0,modHarmonic=0;
for(let m=1;m<=50;m++){
 let G=patch(m),{n,E,P,adj,v,A,B,C,X,Y,Z}=G;cases++;assert(n===2*m+6&&E.length===5*m+10,"size");
 assert(adj[A].length===5&&adj[B].length===m+3&&adj[C].length===m+3,"boundary degree");
 for(let i=3;i<n;i++)assert(orient(P[0],P[1],P[i])>0&&orient(P[1],P[2],P[i])>0&&orient(P[2],P[0],P[i])>0,"outside");
 for(let i=0;i<E.length;i++){let [a,b]=E[i];for(let j=0;j<n;j++)if(j!==a&&j!==b){assert(!on(P[a],P[b],P[j]),"vertex on edge");vertexEdge++}
 for(let j=0;j<i;j++){let [c,d]=E[j];if(a===c||a===d||b===c||b===d)continue;assert(!intersect(P[a],P[b],P[c],P[d]),"crossing");segmentPairs++}}
 for(let a=-1;a<n;a++)for(let b=a+1;b<n;b++){let q=[],set=new Set;for(let i=0;i<n;i++)if(i!==a&&i!==b){q.push(i);set.add(i);break}for(let i=0;i<q.length;i++)for(let j of adj[q[i]])if(j!==a&&j!==b&&!set.has(j)){set.add(j);q.push(j)}assert(q.length===n-(a<0?1:2),"cut");cuts++}
 // exact integer multiple of odd profile (multiply by 3)
 let odd=Array(n).fill(0);odd[B]=3;odd[C]=-3;odd[X]=1;odd[Y]=-1;
 for(let i=1;i<=m;i++){odd[v(i,0)]=1;odd[v(i,1)]=-1}
 for(let i=3;i<n;i++){assert(adj[i].reduce((z,j)=>z+odd[j],0)===adj[i].length*odd[i],"odd profile");oddHarmonic++}
 let s=0;
 for(let p of [10007,10009,10037]){let H=solve(G,p);if(!H){skips++;continue}s++;modSolves++;
 for(let i=1;i<=m;i++){let d=[0,mod(-inv(3,p),p),inv(3,p)];for(let j=0;j<3;j++){assert(mod(H[v(i,1)][j]-H[v(i,0)][j],p)===d[j],"rung");modRungs++}}
 for(let i=3;i<n;i++)for(let j=0;j<3;j++){assert(mod(adj[i].reduce((a,t)=>a+H[t][j],0)-adj[i].length*H[i][j],p)===0,"mod check");modHarmonic++}
 }assert(s>=2,"too few solves")
}
globalThis.result={cases,cuts,segmentPairs,vertexEdge,modRungs,modSolves,skips,oddHarmonic,modHarmonic};
