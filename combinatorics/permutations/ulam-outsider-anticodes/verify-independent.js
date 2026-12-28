"use strict";
function pc(x){let c=0;while(x){c++;x&=x-1n;}return c;}
function gen(n){const id=Array.from({length:n},(_,i)=>i);function moves(p){let r=[];for(let i=0;i<n;i++){let q=p.filter((_,j)=>i!==j);for(let j=0;j<n;j++){let w=q.slice();w.splice(j,0,p[i]);r.push(w);}}return r;}let one=new Map(moves(id).map(p=>[p.join(","),p]));let all=new Map([[id.join(","),id]]);for(let a of one.values())for(let p of moves(a))all.set(p.join(","),p);return [...all.values()];}
function pos(a){let r=Array(a.length);a.forEach((x,i)=>r[x]=i);return r;}
function dd(a,p){let tails=[];for(let v of a){let x=p[v],i=0,j=tails.length;while(i<j){let m=i+j>>1;if(tails[m]<x)i=m+1;else j=m;}tails[i]=x;}return a.length-tails.length;}
function test(n){let P=gen(n),N=P.length,posi=P.map(pos),bits=Array.from({length:N},(_,i)=>1n<<BigInt(i)),idx=new Map(bits.map((b,i)=>[b,i])),A=Array(N).fill(0n),degree=0,ones=[],twos=[];
 for(let i=0;i<N;i++){let d=dd(P[0],posi[i]);if(d===2)twos.push(i);else ones.push(i);for(let j=i+1;j<N;j++)if(dd(P[i],posi[j])<=2){A[i]|=bits[j];A[j]|=bits[i];degree++;}}
 let lifts=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let I=0n;for(let i=0;i<N;i++){let r=P[i].filter(x=>x!==a&&x!==b);if(r.every((x,j)=>!j||x>r[j-1]))I|=bits[i];}lifts.push(I);}
 for(let c of ones){let I=0n;for(let i=0;i<N;i++)if(dd(P[i],posi[c])<=1)I|=bits[i];lifts.push(I);}
 let goal=6*(n-2)+1,nodes=0,color=0,branches=0,maxCandidate=0;
 function ub(Q){let c=0;while(Q){c++;let R=Q;while(R){let b=R&-R,i=idx.get(b);Q^=b;R&=~(A[i]|b);}}color++;return c;}
 function pure(Q,s){nodes++;if(s>=goal)return true;if(s+pc(Q)<goal||s+ub(Q)<goal)return false;let p=Q,deb=-1,best=-1;while(p){let b=p&-p;p^=b;let i=idx.get(b),d=pc(Q&A[i]);if(d>best){best=d;deb=i;}}let L=Q&~A[deb];while(L){let b=L&-L;L^=b;let i=idx.get(b);if(pure(Q&A[i],s+1))return true;Q^=b;}return false;}
 function outer(Q,s,H){nodes++;if(!H.length)return pure(Q,s);if(s+pc(Q)<goal||s+ub(Q)<goal)return false;let O=null,min=1e9;for(let h of H){let R=Q&~h,c=pc(R);if(!c)return false;if(c<min){min=c;O=R;}}while(O){let b=O&-O;O^=b;let i=idx.get(b);branches++;if(outer(Q&A[i],s+1,H.filter(h=>h&b)))return true;Q^=b;}return false;}
 let earlier=0n;
 for(let j of twos){let Q=A[j]&~(1n|earlier),H=lifts.filter(h=>h&bits[j]);maxCandidate=Math.max(maxCandidate,pc(Q));if(outer(Q,2,H))throw Error("counterexample "+n+" "+j);earlier|=bits[j];}
 return {n,N,degree,lifts:lifts.length,twos:twos.length,nodes,color,branches,maxCandidate};}
let out=[];for(let n=5;n<=10;n++){out.push(test(n));}console.log(JSON.stringify(out));