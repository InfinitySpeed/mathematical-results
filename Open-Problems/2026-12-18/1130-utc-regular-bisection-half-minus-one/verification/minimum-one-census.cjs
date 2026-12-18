const construct=(N)=>{
const n=N.length, adj=(u,v)=>!!(N[u]>>v&1), V=[...N.keys()], mat=Array(n).fill(-1);
function tryAug(u, seen){for(const v of V)if(adj(u,v)&&!seen[v]){seen[v]=true;if(mat[v]<0||tryAug(mat[v],seen)){mat[v]=u;return true;}}return false;}
for(const u of V)if(!tryAug(u,[]))return null;
let cycles=[], seen=new Set;
for(const u of V)if(!seen.has(u)){let c=[];for(let w=u;!seen.has(w);w=mat[w]){seen.add(w);c.push(w);}cycles.push(c);}
function solve(C){
 let E=[],T=[];
 for(const v of C){let i=0;if(v.length%2){T.push(v.slice(0,3));i=3;}for(;i<v.length;i+=2)E.push(v.slice(i,i+2));}
 const e=E.length,t=T.length, choose=(x,y)=>E.slice(0,x).concat(T.slice(0,y)).flat(), eNeighbor=(u,L)=>L.some(v=>adj(u,v));
 if(t%2){
  if(e%2)return choose((e+1)/2,(t-1)/2);
  if(e)return choose((e-2)/2,(t+1)/2);
  for(let i=0;i<t;i++)for(let j=0;j<t;j++)if(i!==j)for(let v of T[i])if(eNeighbor(v,T[j]))return [...T[j],v,...T.filter((_,a)=>a!==i&&a!==j).slice(0,(t-3)/2).flat()];
  return false;
 }
 if(e%2===0)return choose(e/2,t/2);
 if(e>=3&&t>=2)return choose((e-3)/2,t/2+1);
 if(t===0){
  for(let i=0;i<e;i++){let [u,v]=E[i];for(let j=0;j<e;j++)for(let h=0;h<e;h++)if(i!==j&&i!==h&&j!==h&&eNeighbor(u,E[j])&&eNeighbor(v,E[h]))return [u,...E[j],...E.filter((_,a)=>a!==i&&a!==j&&a!==h).slice(0,(e-3)/2).flat()];}
  throw Error('odd number of pairs with no two distinct neighboring pairs');
 }
 const [u,v]=E[0]; 
 for(let i=0;i<t;i++)for(let j=0;j<t;j++)if(i!==j&&eNeighbor(u,T[i])&&eNeighbor(v,T[j]))return [u,...T[i],...T.filter((_,a)=>a!==i&&a!==j).slice(0,(t-2)/2).flat()];
 const i=T.findIndex(A=>eNeighbor(u,A));if(i<0||T.some((A,j)=>j!==i&&(eNeighbor(u,A)||eNeighbor(v,A))))throw Error('single common triple');
 for(let j=0;j<t;j++)if(j!==i)for(let a of T[i])if(eNeighbor(a,T[j]))return [a,...T[j],...T.filter((_,k)=>k!==i&&k!==j).slice(0,(t-2)/2).flat()];
 const core=new Set([u,v,...T[i]]), remain=C.filter(A=>A.every(x=>!core.has(x)));
 const k=solve(remain);if(k===false)return false;
 if(k.length!==Math.floor((2+3*t-5)/2))throw Error('wrong floor');
 return [...k,...T[i]];
}
return solve(cycles);
};
const assert=require('node:assert/strict');
const pc=x=>{let s=0;for(;x;x&=x-1)s++;return s};
const add=(N,u,v)=>{N[u]|=1<<v;N[v]|=1<<u;};
const good=(N,m)=>N.every((x,i)=>x&((m>>i&1)?m:~m));
function direct(N){for(let z=0;z<1<<N.length;z++)if(pc(z)===(N.length>>1)&&good(N,z))return true;return false;}
function classified(N){let seen=0,C=[];for(let i=0;i<N.length;i++)if(!(seen>>i&1)){let a=1<<i;for(let z=a;z;){let x=z&-z;z^=x;let b=N[31-Math.clz32(x)]&~a;a|=b;z|=b;}C.push(pc(a));seen|=a;}return N.length%2?C.every(x=>x===3):C.filter(x=>x===5).length===1&&C.every(x=>x===3||x===5);}
function verify(N,brute){const U=construct(N);if(U===null)return 'no factor';assert.equal(U===false,classified(N));if(brute)assert.equal(Boolean(U),direct(N));if(U){const z=U.reduce((a,i)=>a|1<<i,0);assert.equal(pc(z),N.length>>1);assert(good(N,z));}return U?'pass':'exception';}
const counts={};for(let n=3;n<=7;n++){const E=[],N=Array(n).fill(0),H={};for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)E.push([u,v]);for(let m=0;m<(1<<E.length);m++){N.fill(0);for(let k=m;k;k&=k-1)add(N,...E[31-Math.clz32(k&-k)]);if(N.some(x=>pc(x)<2))continue;let z=verify(N,true);H[z]=(H[z]||0)+1;}counts[n]=H;}
assert.deepEqual(counts,{3:{exception:1},4:{pass:10},5:{'no factor':20,pass:233},6:{'no factor':30,pass:12038},7:{'no factor':64582,pass:988211}});
let seed=20261218;const rnd=n=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)>>>8)%n;
const T={};for(let i=0;i<8000;i++){const n=8+i%17,N=Array(n).fill(0),G=[];let rem=n;while(rem){let k=rem<=5?rem:2+rnd(4);if(rem-k===1)k++;G.push(k);rem-=k;}
let w=0;for(let k of G){for(let t=0;t<k;t++)add(N,w+t,w+(t+1)%k);w+=k;}
for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(rnd(100)<14)add(N,u,v);
if(N.some(x=>pc(x)<2))continue;const z=verify(N,n<=11);T[z]=(T[z]||0)+1;}
assert.deepEqual(T,{pass:6580,exception:24});
const U={};for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let c=0;c<=2;c++){const L=Array(a).fill(3).concat(Array(b).fill(5),Array(c).fill(4)),n=L.reduce((x,y)=>x+y,0);if(n===0||n>29)continue;const N=Array(n).fill(0);let w=0;for(const k of L){for(let t=0;t<k;t++)add(N,w+t,w+(t+1)%k);w+=k;}const z=verify(N,n<=14);U[z]=(U[z]||0)+1;}
assert.deepEqual(U,{pass:58,exception:4});console.log({counts,T,U});
