"use strict";
const text=console.log;
const result=(()=>{
function solve(a){a=a.slice();let k=a.length,N=a.reduce((x,y)=>x+y,0), moves=0;const orig=a.slice(),g=(x,y)=>y?g(y,x%y):x,G=a.reduce(g);a=a.map(x=>x/G);N/=G;let p=a.filter(x=>x%2).length,q=Math.floor(N/k),r=N%k,oo=q%2?k-r:r;
function mv(j,i){if(!(a[j]>a[i]&&a[i]>0&&i!==j))throw Error(JSON.stringify({a,j,i,orig}));a[j]-=a[i];a[i]*=2;moves++;if(moves>1e7)throw Error("limit");}
function cycle(i,j,want){let M=a[i]+a[j];if(M%2!==1)throw Error("not odd");let x=a[i];while(a[i]!==want){if(a[i]<a[j])mv(j,i);else mv(i,j);if(a[i]===x)throw Error("cycle target");}}
function absorb(P,U,V,D){let m=a[P];for(let t=1;t<=D;t*=2){if(Math.floor(D/t)%2)mv(U,P);else mv(V,P)}}
function one(S){while(true){let P=S.reduce((i,j)=>a[i]<=a[j]?i:j),m=a[P];if(m===1)return P;let U=S.find(i=>a[i]%m!==0),V=S.find(i=>i!==U&&i!==P);if(U===undefined)throw Error("gcd");if(a[V]<a[U]&&a[V]%m!==0)[U,V]=[V,U];while(a[V]<a[U])mv(U,V);if(a[U]<m)continue;absorb(P,U,V,Math.floor(a[U]/m));}}
function cup(Z,F,P){let c=a[Z];if(c%2||a[P]%2!==1)throw Error("cup");mv(F,Z);cycle(Z,P,c);}
function two(S){for(;;){let Z=S.filter(i=>a[i]%2===0).reduce((i,j)=>a[i]<=a[j]?i:j),c=a[Z];if(c===2)return Z;let F=S.find(i=>a[i]%2===0&&a[i]%c!==0),P=S.find(i=>a[i]%2);if(F!==undefined){while(a[F]>c)cup(Z,F,P);continue;}
F=S.find(i=>a[i]%2&&a[i]%c!==c/2);if(F===undefined)throw Error("rho");P=S.find(i=>a[i]%2&&i!==F);while(a[F]>c)cup(Z,F,P);let rho=a[F];mv(Z,F);if(rho>c/2)mv(F,Z);
}}
let O,E;const S=Array.from({length:k},(_,i)=>i);
if(!r&&(q&(q-1))===0){while(q>1){while(a.some(x=>x%2)){let I=S.filter(i=>a[i]%2),i=I[0],j=I.find(j=>a[j]!==a[i]);if(j===undefined){let z=S.find(j=>a[j]%2===0&&a[j]!==2*a[i]);if(z===undefined)throw Error("equal odds");if(a[z]>a[i])mv(z,i);else mv(i,z);I=S.filter(i=>a[i]%2);i=I[0];j=I.find(j=>a[j]!==a[i]);}if(a[i]<a[j])mv(j,i);else mv(i,j);}a=a.map(x=>x/2);q/=2;}return {width:0,moves};}
if(r&&p>=oo){O=Array(oo).fill(q%2?q:q+1);E=Array(k-oo).fill(q%2?q+1:q);}
else if(r===0&&q%2===0){O=[q-1,q+1];E=Array(k-2).fill(q);}
else{let t=q%2?q:q+1;if(p===k){let i=0,j=a.findIndex(x=>x!==a[0]);if(j<0)throw Error("uniform");if(a[i]<a[j])mv(j,i);else mv(i,j);p-=2;}let hi=(N-k*(t-1)-p)/2;O=Array(p).fill(t);E=Array(k-p-hi).fill(t-1).concat(Array(hi).fill(t+1));}
if(O.length<1||E.length<1||O.reduce((x,y)=>x+y,0)+E.reduce((x,y)=>x+y,0)!==N)throw Error(JSON.stringify({orig,O,E}));
let active=S.slice();if(a.every(x=>x%2)){let i=0,j=a.findIndex(x=>x!==a[0]);if(j<0)throw Error("uniform2");if(a[i]<a[j])mv(j,i);else mv(i,j);}
if(O.length>=2){let Z=two(active);while(O.length>=2){let w=O.shift(),P=active.find(i=>a[i]%2),R=active.find(i=>i!==P&&a[i]%2);while(a[P]>w)cup(Z,P,R);while(a[P]<w){let F=active.find(i=>i!==P&&i!==Z&&a[i]>2);if(F===undefined)throw Error("donor");cup(Z,F,P);}active=active.filter(i=>i!==P);}
}
let odd=O[0];E.sort((x,y)=>x-y);while(active.length>2){let P=one(active),E0=E.shift(),L=active.filter(i=>i!==P).sort((i,j)=>a[j]-a[i]),V=L[0],U=L[1];while(a[U]<E0)mv(V,U);if(a[U]>a[V])[U,V]=[V,U];if(a[U]<E0)throw Error("small");let D=a[U]-E0;if(D)absorb(P,U,V,D);active=active.filter(i=>i!==U);}
let P=active.find(i=>(a[i]&(a[i]-1))===0);if(P===undefined)throw Error("no power");let M=a[active[0]]+a[active[1]];cycle(P,active.find(i=>i!==P),Math.ceil(M/2));
let target=E.concat(O),res=a.slice().sort((x,y)=>x-y);let width=res[k-1]-res[0];return {width:width*G,moves,res:res.map(x=>x*G)};
}
function* parts(N,k,l=1,a=[]){if(k===1){if(N>=l)yield a.concat(N);return;}for(let i=l;i*k<=N;i++)yield* parts(N-i,k-1,i,a.concat(i))}
let cnt=0,maxMoves=0,sumMoves=0,fail=[];for(let k=3;k<=6;k++)for(let n=k;n<=(k<=4?80:k===5?50:36);n++)for(let a of parts(n,k)){const g=(x,y)=>y?g(y,x%y):x,G=a.reduce(g),S=n/G,q=Math.floor(S/k),r=S%k,p=a.filter(z=>z/G%2).length,oo=q%2?k-r:r;let want=G*(r?(p>=oo?1:2):((q&(q-1))===0?0:2));try{let x=solve(a);if(x.width!==want)throw Error(JSON.stringify(x));cnt++;maxMoves=Math.max(maxMoves,x.moves);sumMoves+=x.moves}catch(e){if(fail.length<20)fail.push([a,want,String(e)])}}return {cnt,maxMoves,sumMoves,fail}

})();
if(result!==undefined) console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v));
