console.log((() => {
const C=(n,k)=>k<0||n<k?0:k===0?1:n*C(n-1,k-1)/k;
function sub(A,k){let R=[];function g(i,S){if(S.length===k){R.push(S);return;}for(let j=i;j<=A.length-k+S.length;j++)g(j+1,S.concat(A[j]));}g(0,[]);return R;}
let seed=1325;const random=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;};
function build(n,s,perm,planted=0){const A=Array.from({length:n},()=>Array(n).fill(false)),q=s-2,V=[...A.keys()],pair=sub(V,2);function common(x,y){return V.filter(z=>A[x][z]&&A[y][z]);}function cl(S){return S.every((x,i)=>S.slice(0,i).every(y=>A[x][y]));}
if(planted)for(let [x,y] of pair)if(x<q&&y<q+planted)A[x][y]=A[y][x]=true;
if(perm)for(let i=pair.length-1;i>0;i--){let j=random(i+1);[pair[i],pair[j]]=[pair[j],pair[i]];}
for(let [x,y] of pair)if(!sub(common(x,y),q).some(cl)&&!A[x][y])A[x][y]=A[y][x]=true;
return A;}
function inspect(A,q,stats){const V=[...A.keys()],n=V.length;const same=(x,y)=>!A[x][y];const cl=S=>S.every((x,i)=>S.slice(0,i).every(y=>A[x][y]));
const com=(x,y)=>V.filter(z=>A[x][z]&&A[y][z]);
const permKey=xs=>{let i=xs.indexOf(Math.min(...xs));let z=xs.slice(i).concat(xs.slice(0,i));if(z[1]>z[4])z=[z[0],...z.slice(1).reverse()];return z.join(',');};
let cycles=new Map;for(let a of V)for(let b of V)if(b>a&&A[a][b])for(let c of V)if(c>a&&c!==b&&A[b][c])for(let d of V)if(d>a&&d!==b&&d!==c&&A[c][d])for(let e of V)if(e>b&&e!==c&&e!==d&&A[d][e]&&A[e][a])cycles.set([a,b,c,d,e].join(','),[a,b,c,d,e]);
let edgeSeen=new Map, ep=(a,b)=>[Math.min(a,b),Math.max(a,b)].join(',');
for(let L of cycles.values())L.forEach((x,i)=>{let k=ep(x,L[(i+1)%5]);edgeSeen.set(k,(edgeSeen.get(k)||0)+1);});
for(let [a,v] of sub(V,2)){let G=com(a,v);if(!A[a][v]){if(!sub(G,q).some(cl))throw Error('not saturated');if(G.length>q){let Q=sub(G,q).find(cl);let x=G.find(z=>!Q.includes(z));const b=Q[0],c=Q[1];if(!cycles.has(permKey([a,x,v,b,c])))throw Error('pair excess');stats.pair++;}continue;}else if(sub(G,q).some(cl))throw Error('not free');
let k=ep(a,v), M=V.filter(w=>w!==a&&w!==v&&!G.includes(w)).length, non=sub(G,2).filter(([x,y])=>!A[x][y]).length,N=edgeSeen.get(k)||0;
if(3*N<M||N<non)throw Error('edge counts');stats.edges++;}
for(let T of sub(V,q).filter(cl)){let I=V.filter(x=>T.every(t=>A[x][t])), S=V.filter(x=>!T.includes(x)&&!I.includes(x));if(I.some(x=>I.some(y=>A[x][y])))throw Error('not independent');let U=new Set, X=new Map, pairs=0;
let base=new Map([...cycles].filter(([_,L])=>L.every(x=>I.includes(x)||T.includes(x))));
if(base.size!==12*C(q,5)+12*I.length*C(q,4)+6*C(I.length,2)*C(q,3))throw Error('join formula');
for(let u of I)for(let v of S)if(same(u,v)){let Q=sub(com(u,v),q).find(cl), t=T.find(z=>!A[v][z]), a=sub(com(v,t),q).find(cl)[0], x=Q.find(z=>z!==a);
pairs++; const k=permKey([v,a,t,u,x]);if(!cycles.has(k))throw Error('extra literal cycle');X.set(k,(X.get(k)||0)+1);
for(let r of Q)for(let s of Q)if(s!==r)for(let w of Q)if(w!==r&&w!==s){
 let k=permKey([u,r,v,s,w]);if(!cycles.has(k)||U.has(k)||base.has(k))throw Error('baseline duplicated');U.add(k);}}
if([...X].some(([k,m])=>m>5||U.has(k)||base.has(k))||U.size!==pairs*q*(q-1)*(q-2)||X.size*5<pairs)throw Error('extras overlap');stats.pairs+=pairs;stats.cliques++;}
stats.graphs++;stats.cycles+=cycles.size;
}
const S={graphs:0,edges:0,pair:0,pairs:0,cycles:0,cliques:0};for(let q=3;q<=6;q++)for(let n=q+2;n<=Math.min(q+8,13);n++){inspect(build(n,q+2,0),q,S);for(let b=0;b<12;b++)inspect(build(n,q+2,1,b%Math.max(1,n-q)),q,S);}
return S;
})());
console.log((()=>{const out=[];for(let n=5;n<=6;n++){const V=[...Array(n).keys()],E=V.flatMap((i)=>V.filter(j=>j>i).map(j=>[i,j])), P=(S)=>S.length?S.flatMap((x,i)=>P(S.filter((_,j)=>j!==i)).map(A=>[x,...A])):[[]];
const cl=V.map(x=>V.filter(y=>y!==x)).filter(S=>S.length===5);if(n===5)cl.push(V);
let sat=0,min=Infinity,max=0,minima=0;
for(let a=0;a<1<<E.length;a++){const W=V.map(()=>Array(n).fill(false));E.forEach(([x,y],i)=>W[x][y]=W[y][x]=!!(a>>i&1));const cnt=cl.map(S=>S.reduce((m,x,i)=>m+S.slice(i+1).filter(y=>!W[x][y]).length,0));if(cnt.some(x=>x===0))continue;if(E.some(([x,y])=>!W[x][y]&&!cl.some((S,i)=>S.includes(x)&&S.includes(y)&&cnt[i]===1)))continue;sat++;
let cycles=0;for(let S of cl)for(let R of P(S.slice(1)))if(R[0]<R[3]&&R.every((x,i)=>W[x][i===0?S[0]:R[i-1]])&&W[R[3]][S[0]])cycles++;
if(cycles<min){min=cycles;minima=0;}if(cycles===min)minima++;max=Math.max(max,cycles);}
out.push({n,sat,min,max,minima});}return out;})());
