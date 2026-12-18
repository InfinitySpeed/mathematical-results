"use strict";
// Node.js, no dependencies.
const run=()=>{
function choose(A,k){const R=[];function go(i,S){if(!k){return}if(S.length===k){R.push(S);return}for(let j=i;j<=A.length-k+S.length;j++)go(j+1,[...S,A[j]]);}if(k)go(0,[]);else R.push([]);return R;}
const nums=n=>Array.from({length:n},(_,i)=>i), bin=(n,r)=>{if(n<r)return 0;let x=1;for(let j=1;j<=r;j++)x=x*(n+1-j)/j;return x;};
const cap=(n,r,c)=>n<r?0:c===2&&n<2*r?2*bin(n,r):bin(n,r);
function m(r,t,c=1,one=false){for(let n=r;n<100;n++){const v=one?(n<2*r?bin(n,r):bin(n-1,r-1)):cap(n,r,c);if(v>=t)return n;}throw Error("range");}
let local=0, fixtures=0, checkedPairs=0, induced=0, negatives=[];
function host(N,r,c){return choose(nums(N),r).flatMap(S=>nums(c).map(i=>[S,i]));}
const adj=(a,b,c)=>a[0].some(x=>b[0].includes(x))||c>1&&a[1]===b[1];
function find(G, sizes,c, add){const E=(i,j)=>i!==j&&(adj(G[i],G[j],c)||add&&((i===add[0]&&j===add[1])||(j===add[0]&&i===add[1])));function pack(idx, pool){if(idx===sizes.length)return true;const k=sizes[idx];function rec(S,A){if(S.length===k)return pack(idx+1,pool.filter(i=>!S.includes(i)&&S.every(j=>!E(i,j))));if(S.length+A.length<k)return false;for(let i=0;i<A.length;i++){const u=A[i];if(rec([...S,u],A.slice(i+1).filter(v=>E(u,v))))return true;}return false;}return rec([],pool);}return pack(0,nums(G.length));}
for(let r=1;r<=2;r++)for(let n=r;n<=2*r;n++)for(let c of [1,2]){const G=host(n,r,c), expected=c===1&&n>=2*r?bin(n-1,r-1):cap(n,r,c);if(!find(G,[expected],c)||expected<G.length&&find(G,[expected+1],c))throw Error("cap");local++;}
for(let r of [2,3,4])for(let p=2;p<=6;p++)for(let a=1;a<=7;a++){
 const t=bin(2*r-1,r-1)+1,sz=[t,...nums(p-1).map((_,i)=>1+(a+3*i)%(2*t))];
 const N=sz.reduce((z,k)=>z+m(r,k,1,true),-1),U=nums(2*r),e=U.slice(0,r),f=U.slice(r),a1=choose(U.slice(1),r-1).map(x=>[[0,...x],0]).concat([[f,0]]);let j=2*r;
 const Z=[a1,...sz.slice(1).map(k=>{const n=m(r,k,1,true),S=nums(n).map(x=>x+j);j+=n;let X=n<2*r?choose(S,r):choose(S.slice(1),r-1).map(x=>[S[0],...x]);return X.slice(0,k).map(x=>[x,0]);})]; if(j!==N)throw Error("res");
 check(Z,[e,0],[f,0],1); if(r===2&&p===2&&sz[1]<=3){const G=host(N,r,1);if(find(G,sz,1)||!find(G,sz,1,[G.findIndex(x=>JSON.stringify(x)===JSON.stringify([e,0])),G.findIndex(x=>JSON.stringify(x)===JSON.stringify([f,0]))]))throw Error("direct1");induced++;}
}
for(let r=1;r<=3;r++)for(let p=2;p<=6;p++)for(let a=1;a<=7;a++){
 const t=bin(2*r,r)+1,sz=[t,...nums(p-1).map((_,i)=>i%3===0&&a%2===0?1:t+a+i)];
 const N=sz.reduce((z,k)=>z+m(r,k),-1),U=nums(2*r),e=U.slice(0,r),f=U.slice(r),a1=choose(U.slice(1),r-1).flatMap(x=>[[[0,...x],0],[[0,...x],1]]).concat([[f,1]]);let j=2*r;
 if(sz.some(k=>m(r,k)!==m(r,k,2)))throw Error("hypothesis");
 const Z=[a1,...sz.slice(1).map((k,i)=>{const n=m(r,k),S=nums(n).map(x=>x+j);j+=n;return choose(S,r).slice(0,k).map(x=>[x,i+2]);})];if(j!==N)throw Error("res");
 check(Z,[e,0],[f,1],p+1);
 if(r===1&&p===2&&a<=2){const G=host(N,r,p+1), ii=G.findIndex(x=>x[0][0]===0&&x[1]===0),jj=G.findIndex(x=>x[0][0]===1&&x[1]===1);if(find(G,sz,p+1)||!find(G,sz,p+1,[ii,jj]))throw Error("direct2");induced++;}
}
function check(Z,e,f,c){fixtures++;const s=x=>JSON.stringify(x);for(let i=0;i<Z.length;i++)for(let j=i;j<Z.length;j++)for(let x=0;x<Z[i].length;x++)for(let y=j===i?x+1:0;y<Z[j].length;y++){const a=Z[i][x],b=Z[j][y],added=s(a)===s(e)&&s(b)===s(f)||s(a)===s(f)&&s(b)===s(e);if(s(a)===s(b)||(adj(a,b,c)||added)!==(i===j))throw Error("literal");checkedPairs++;}}
for(let r=1;r<=8;r++){const t=bin(2*r,r)+1;for(let k=2;k<t;k++)if(m(r,k,2)<m(r,k))negatives.push([r,k]);}
return {local,fixtures,checkedPairs,induced,negativeTypes:negatives.length,firstNegative:negatives[0]};
};
const r=run();
if(r.local!==10||r.fixtures!==210||r.checkedPairs!==307636||r.induced!==4)throw Error("replay census");
console.log(JSON.stringify(r));
