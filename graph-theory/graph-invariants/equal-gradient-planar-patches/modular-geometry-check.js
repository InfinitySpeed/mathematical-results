
"use strict";
const assert=(b,s)=>{if(!b)throw Error(s)};
function patch(m,k=1,options={}){
 // k side columns on either side of the central column, width w=2k+1.
 const w=2*k+1,n=w*m+5,A=0,B=1,C=2,X=n-2,Y=n-1;
 const v=(i,j)=>3+(i-1)*w+j;
 const E=[[A,B],[B,C],[C,A]],P=Array(n);
 const height=m+3,span=(2*k+2)*height;
 P[A]=[0,height];P[B]=[-span,0];P[C]=[span,0];
 for(let i=1;i<=m;i++)for(let j=0;j<w;j++){
  let z=v(i,j);P[z]=[2*(j-k),height-i];
  if(j+1<w)E.push([z,v(i,j+1)]);
  if(i<m)E.push([z,v(i+1,j)]);
  if(i===1)E.push([A,z]);
  if(i===m&&j<k)E.push([B,z]);
  if(i===m&&j>k)E.push([C,z]);
 }
 E.push([v(m,k),X],[v(m,k),Y],[X,Y],[X,B],[Y,C]);
 P[X]=[-1,1];P[Y]=[1,1];
 let adj=Array.from({length:n},()=>[]);
 for(let [a,b] of E){assert(a!==b&&!adj[a].includes(b),"loop/duplicate");adj[a].push(b);adj[b].push(a)}
 return {m,k,w,n,A,B,C,X,Y,E,P,v,adj};
}
function orient(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
function on(a,b,p){return orient(a,b,p)===0&&(p[0]-a[0])*(p[0]-b[0])<=0&&(p[1]-a[1])*(p[1]-b[1])<=0}
function intersect(a,b,c,d){let x=orient(a,b,c),y=orient(a,b,d),z=orient(c,d,a),w=orient(c,d,b);return x*y<0&&z*w<0||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b)}
let segmentPairs=0,vertexEdge=0,vertexCuts=0,graphCases=0;
function checkGeometry(G){
 let {E,P,n}=G;
 assert(new Set(P.map(x=>x.join(","))).size===n,"coincident");
 for(let i=0;i<E.length;i++){
 let [a,b]=E[i];for(let t=0;t<n;t++)if(t!==a&&t!==b){assert(!on(P[a],P[b],P[t]),"vertex on edge");vertexEdge++}
 for(let j=0;j<i;j++){let [c,d]=E[j];if([a,b].includes(c)||[a,b].includes(d))continue;
 assert(!intersect(P[a],P[b],P[c],P[d]),"crossing "+JSON.stringify({m:G.m,k:G.k,i,j,E_i:E[i],E_j:E[j]}));segmentPairs++}
 }
 for(let i=3;i<n;i++)assert(orient(P[0],P[1],P[i])>0&&orient(P[1],P[2],P[i])>0&&orient(P[2],P[0],P[i])>0,"outside triangle");
}
function connectivity(G,exhaustive=true){
 const {n,adj}=G,seen=new Int32Array(n),Q=new Int32Array(n);let stamp=0;
 for(let a=-1;a<n;a++)for(let b=a+1;b<n;b++){
 if(!exhaustive&&a>=0&&b>=0&&((a*31+b*17)%11))continue;
 stamp++;let root=0;while(root===a||root===b)root++;let head=0,tail=1;Q[0]=root;seen[root]=stamp;
 while(head<tail){let x=Q[head++];for(let y of adj[x])if(y!==a&&y!==b&&seen[y]!==stamp){seen[y]=stamp;Q[tail++]=y}}
 assert(tail===n-(a>=0?2:1),"vertex cut "+JSON.stringify({m:G.m,k:G.k,a,b}));vertexCuts++;
 }
}
const mod=(x,p)=>((x%p)+p)%p;
function inverse(a,p){let t=0,y=1,b=p;while(a){let q=Math.floor(b/a);[b,a]=[a,b-q*a];[t,y]=[y,t-q*y]}assert(b===1,"nonunit");return mod(t,p)}
function solveMod(G,p){
 const {n,adj}=G,N=n-3,cols=N+3;
 let A=Array.from({length:N},(_,i)=>{let a=new Float64Array(cols);a[i]=adj[i+3].length;for(let j of adj[i+3]){if(j<3)a[N+j]=1;else a[j-3]=p-1}return a});
 for(let j=0;j<N;j++){
 let k=j;while(k<N&&!A[k][j])k++;if(k===N)return null;[A[j],A[k]]=[A[k],A[j]];
 let inv=inverse(A[j][j],p);for(let l=j;l<cols;l++)A[j][l]=mod(A[j][l]*inv,p);
 for(let i=j+1;i<N;i++){let c=A[i][j];if(c)for(let l=j;l<cols;l++)A[i][l]=mod(A[i][l]-c*A[j][l],p)}
 }
 let sol=Array.from({length:n},(_,i)=>i<3?Array.from({length:3},(_,j)=>+(i===j)):Array(3).fill(0));
 for(let j=N-1;j>=0;j--)for(let k=0;k<3;k++){let z=A[j][N+k];for(let i=j+1;i<N;i++)z=mod(z-A[j][i]*sol[i+3][k],p);sol[j+3][k]=z}return sol;
}
let solves=0,singular=0,modAxis=0,modHarmonic=0,modFullFormula=0;
for(let m=1;m<=50;m++){
 let G=patch(m);graphCases++;assert(G.n===3*m+5&&G.E.length===5*m+10,"wrong size");
 assert(G.adj[0].length===5&&G.adj[1].length===4&&G.adj[2].length===4,"boundary degrees");
 checkGeometry(G);connectivity(G);
 let successes=0;
 for(let p of [10007,10009,10037]){
 let H=solveMod(G,p);if(!H){singular++;continue}successes++;solves++;
 let d=[mod(-inverse(m+1,p),p),inverse(2*(m+1),p),inverse(2*(m+1),p)];
 let prev=0;for(let i=1;i<=m;i++){let z=G.v(i,1);for(let j=0;j<3;j++){assert(mod(H[z][j]-H[prev][j],p)===d[j],"axis failure");modAxis++}prev=z}
 let f=[0,1];for(let i=2;i<=m+1;i++)f.push(mod(3*f[i-1]-f[i-2],p));assert(f[m+1]!==0,"unexpected singular odd solution");
 for(let i=1;i<=m;i++)for(let j=0;j<3;j++){
 let even=[mod((m+1-i)*inverse(m+1,p),p),mod(i*inverse(2*(m+1),p),p),mod(i*inverse(2*(m+1),p),p)],odd=mod(f[i]*inverse(2*f[m+1]%p,p),p);
 for(let col=0;col<3;col++){let sign=1-col;let pred=mod(even[j]+sign*(j===1?odd:j===2?-odd:0),p);assert(H[G.v(i,col)][j]===pred,"full formula");modFullFormula++}
 }
 for(let i=3;i<G.n;i++)for(let j=0;j<3;j++){let z=G.adj[i].reduce((a,b)=>a+H[b][j],0);assert(mod(z-G.adj[i].length*H[i][j],p)===0,"solver harmonic");modHarmonic++}
 }
 assert(successes>=2,"too few nonsingular controls");
}
let widthCases=0,widthModAxis=0;
for(let k=2;k<=4;k++)for(let m=1;m<=17;m++){
 let G=patch(m,k);widthCases++;assert(G.n===(2*k+1)*m+5&&G.E.length===(4*k+1)*m+2*k+8,"wide size");
 checkGeometry(G);connectivity(G,false);
 let p=10007,H=solveMod(G,p);if(!H){p=10009;H=solveMod(G,p)}assert(!!H,"wide singular");
 let d=[mod(-inverse(m+1,p),p),inverse(2*(m+1),p),inverse(2*(m+1),p)];
 let prev=0;for(let i=1;i<=m;i++){let z=G.v(i,k);for(let j=0;j<3;j++){assert(mod(H[z][j]-H[prev][j],p)===d[j],"wide axis failure");widthModAxis++}prev=z}
}
globalThis.result={graphCases,widthCases,segmentPairs,vertexEdge,vertexCuts,solves,singular,modAxis,modHarmonic,modFullFormula,widthModAxis};
