"use strict";
const text=console.log;
const result=(()=>{

const revWord=W=>[...W].reverse();
function cross(A,B){if(A.length===1){return [A[0],B[0]]}let h=A.length/2,a=A.slice(0,h),b=A.slice(h),c=B.slice(0,h),d=B.slice(h);return [...cross(a,c),...revWord(cross(a,d)),...cross(b,d),...revWord(cross(b,c))]}
function firstOrder(w,S){let set=new Set(S),seen=new Set;for(let a of w)if(set.has(a))seen.add(a);return [...seen]}
function adaptCross(A,B,lastA,lastB){const U=cross(A,B),M=new Map;let x=firstOrder(U,A),y=firstOrder(U,B);x.forEach((v,i)=>M.set(v,lastA[i]));y.forEach((v,i)=>M.set(v,lastB[i]));return U.map(v=>M.get(v))}
function full(S){if(S.length===2)return S.slice();let h=S.length/2,A=S.slice(0,h),B=S.slice(h),U=full(A),V=full(B),firstA=firstOrder(revWord(U),A),firstB=firstOrder(revWord(V),B);return [...U,...V,...adaptCross(A,B,firstA,firstB)]}
function rs(w,n){let r=Array.from({length:n},()=>new Uint32Array(n)),last=new Int32Array(n*n).fill(-1);for(let a of w)for(let b=0;b<n;b++)if(b!==a){let i=Math.min(a,b),j=Math.max(a,b),z=i*n+j;if(last[z]!==a){last[z]=a;r[i][j]++}}return r}
function stats(w,n){let r=rs(w,n),max=0,tot=0,counts={};for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=r[i][j];max=Math.max(max,v);tot+=v;counts[v]=(counts[v]||0)+1}return{n,max,tot,counts}}
function literal(w,n){let pos=Array.from({length:n},()=>[]);w.forEach((v,i)=>pos[v].push(i));let r=Array.from({length:n},()=>new Uint32Array(n));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let i=0,j=0,last=-1,c=0;while(i<pos[a].length||j<pos[b].length){let x;if(j>=pos[b].length||i<pos[a].length&&pos[a][i]<pos[b][j]){x=a;i++}else{x=b;j++}if(x!==last){last=x;c++}}r[a][b]=c}return r}
function verify(w,n){let seen=new Set;for(let i=0;i<w.length;i+=2){let a=w[i],b=w[i+1],p=Math.min(a,b)*n+Math.max(a,b);if(a===b||seen.has(p))throw Error("pair");seen.add(p)}if(seen.size!==n*(n-1)/2)throw Error("missing");let a=rs(w,n),b=literal(w,n);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(a[i][j]!==b[i][j])throw Error("projection");return stats(w,n)}

function reverseOrder(W,S){return firstOrder(revWord(W),S)}
function remap(W,A,B,desiredA,desiredB){let M=new Map;let x=firstOrder(W,A),y=firstOrder(W,B);(desiredA||x).forEach((v,i)=>M.set(x[i],v));(desiredB||y).forEach((v,i)=>M.set(y[i],v));return W.map(x=>M.get(x))}
function rect(A,B){
 if(A.length===1||B.length===1){let w=[];for(let a of A)for(let b of B)w.push(a,b);return w}
 const h=Math.floor(A.length/2),k=Math.floor(B.length/2),a=A.slice(0,h),b=A.slice(h),c=B.slice(0,k),d=B.slice(k);
 let U=rect(a,c),V=remap(rect(a,d),a,d,reverseOrder(U,a),null);
 let X=remap(rect(b,d),b,d,null,reverseOrder(V,d));
 let Y=remap(rect(b,c),b,c,reverseOrder(X,b),reverseOrder(U,c));
 return [...U,...V,...X,...Y];
}
const tiny4=[0,1,1,2,2,0,0,3,2,3,3,1];
function allPairs(S){
 if(S.length<2)return [];if(S.length===2)return S.slice();if(S.length===3)return [S[0],S[1],S[1],S[2],S[2],S[0]];if(S.length===4)return tiny4.map(x=>S[x]);
 let h=Math.floor(S.length/2),A=S.slice(0,h),B=S.slice(h),U=allPairs(A),V=allPairs(B),W=remap(rect(A,B),A,B,reverseOrder(U,A),reverseOrder(V,B));return [...U,...V,...W];
}

let seed=987654321;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}
function shuffle(S){let A=S.slice();for(let i=A.length-1;i>0;i--){let j=rand(i+1);[A[i],A[j]]=[A[j],A[i]]}return A}
function randomRect(A,B){if(A.length===1||B.length===1){let w=[];for(let a of A)for(let b of B)w.push(a,b);return w}A=shuffle(A);B=shuffle(B);let h=A.length>>1,k=B.length>>1,a=A.slice(0,h),b=A.slice(h),c=B.slice(0,k),d=B.slice(k);return [...randomRect(a,c),...randomRect(a,d),...randomRect(b,d),...randomRect(b,c)]}
function randomFull(S){if(S.length<2)return [];if(S.length===2)return S.slice();let h=S.length>>1,A=S.slice(0,h),B=S.slice(h);return [...randomFull(A),...randomFull(B),...randomRect(A,B)]}
function expand(w,n,s){const r=rs(w,n);let result=[];for(let k=0;k<w.length;k+=2){let x=w[k],y=w[k+1],v=r[Math.min(x,y)][Math.max(x,y)];if(v>s+1)throw Error("cannot expand");let len=2+2*Math.floor((s+1-v)/2);for(let j=0;j<len;j++){let a=j%2?y:x;if(result.at(-1)!==a)result.push(a)}}return result}

let totals=[],checks=0,pairs=0,expanded=0,wordlen=0;
for(let n of [3,4,5,7,8,11,16,23,32,47,64,95,128,256]){
 let max=0,total=0,minmax=1e9,trial=n>=128?5:20;
 for(let i=0;i<trial;i++){let w=randomFull([...Array(n).keys()]),t=verify(w,n);max=Math.max(max,t.max);minmax=Math.min(minmax,t.max);total+=t.tot;checks++;pairs+=n*(n-1)/2;
 if(n<=47&&i<4){let s=Math.max(n,t.max),W=expand(w,n,s),r=literal(W,n),N=n*(n-1)/2;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(r[a][b]>s+1)throw Error("expanded invalid");for(let k=1;k<W.length;k++)if(W[k]===W[k-1])throw Error("repeat");if(W.length<N*(s+1)-t.tot+1)throw Error("lower bound");expanded++;wordlen+=W.length}
 }
 totals.push({n,trial,minmax,max,meanRun:total/(trial*n*(n-1)/2)})
}
let exact=[];
for(let n=2;n<=40;n++){let w=allPairs([...Array(n).keys()]);let t=verify(w,n),W=expand(w,n,n),N=n*(n-1)/2,r=literal(W,n);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(r[i][j]>n+1)throw Error("det diagonal invalid");if(W.length<N*(n+1)-t.tot+1)throw Error("det lower invalid");exact.push({n,len:W.length,upper:n*N+1,max:t.max,tot:t.tot})}
console.log(JSON.stringify({totals,checks,pairs,expanded,wordlen,exact}));
for(let n=2;n<=128;n++){let t=verify(allPairs([...Array(n).keys()]),n);if(t.max>n+1)throw Error("max");}


})();
if(result!==undefined) console.log(JSON.stringify(result,(_,v)=>typeof v==="bigint"?String(v):v));
