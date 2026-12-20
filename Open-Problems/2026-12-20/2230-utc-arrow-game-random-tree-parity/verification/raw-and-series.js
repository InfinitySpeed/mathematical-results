"use strict";
function raw(E){
 const D=Array.from({length:1+Math.max(...E.flat())},()=>[]);E.forEach(([u,v],i)=>{D[u].push([i,1]);D[v].push([i,2]);});
 const M=E.map(([u,v],i)=>D[u].length>1&&D[v].length>1?i:-1).filter(i=>i>=0),P=E.map((_,i)=>3**i),C=new Map();
 function rec(x){
  if(C.has(x))return C.get(x);
  let opt=0n;for(const i of M)if(Math.floor(x/P[i])%3===0)for(let a=1;a<=2;a++){
   const y=x+a*P[i];if(E[i].some(v=>D[v].every(([j,b])=>Math.floor(y/P[j])%3===b)||D[v].every(([j,b])=>Math.floor(y/P[j])%3===3-b)))continue;
   opt|=1n<<BigInt(rec(y));
  }
  let g=0;while(opt>>BigInt(g)&1n)g++;C.set(x,g);return g;
 }
 const g=rec(0);return {g,m:M.length,states:C.size};
}
function spider(L){const E=[];let v=1;for(const k of L){let w=0;for(let i=0;i<k;i++){E.push([w,v]);w=v++;}}return E;}
function graft(E,r,F,q){const off=Math.max(...E.flat())+1;return [...E,...F.map(([u,v])=>[u+off,v+off]),[r,q+off]];}
const A=spider([2,4,8]),B=spider([14]),rA=1,rB=1;
function games(){
 const v=[raw(A),raw(B)];
 if(v[0].g||v[0].m!==11||v[1].g||v[1].m!==12)throw Error(JSON.stringify(v));
 const tests=[];for(const F of [spider([1]),spider([2]),spider([1,1]),spider([1,1,1])]){
 const x=raw(graft(A,rA,F,0)),y=raw(graft(B,rB,F,0));if(x.g!==y.g||x.m+1!==y.m)throw Error("graft");tests.push([x,y]);
 }
 return {gadgets:v,grafts:tests};
}
function series(N,a){
 const R=[0n],S=[0n],P=[1n],Q=[1n],C=[0n],D=[0n];
 for(let n=1;n<=N;n++){
  R[n]=P[n-1];S[n]=Q[n-1]-(n===a?2n:0n);
  if(S[n]<0n||S[n]>R[n]||(R[n]-S[n])%2n)throw Error("signed coefficients");
  C[n]=0n;D[n]=0n;
  for(let d=1;d<=n;d++)if(n%d===0){C[n]+=BigInt(d)*R[d];D[n]+=BigInt(d)*((n/d)%2?S[d]:R[d]);}
  let p=0n,q=0n;for(let j=1;j<=n;j++){p+=C[j]*P[n-j];q+=D[j]*Q[n-j];}
  if(p%BigInt(n)||q%BigInt(n))throw Error("not integral");
  P[n]=p/BigInt(n);Q[n]=q/BigInt(n);
 }
 return {R,S};
}
function explicit(N){
 const L=[[],["()"]],A="((()))",B="(()())";let checks=0;
 for(let n=2;n<=N;n++){
  const menu=L.flat().sort(),out=[];
  function go(w,first,S){if(!w){out.push("("+S+")");return;}for(let i=first;i<menu.length;i++){const m=menu[i],c=m.length/2;if(c<=w)go(w-c,i,S+m);}}
  go(n-1,0,""); if(new Set(out).size!==out.length)throw Error("nonunique");L[n]=out;
 }
 const C=series(N,3);
 for(let n=1;n<=N;n++){
 let bias=0;for(const t of L[n]){
  let size=0;for(let i=0;i<t.length;i++){if(t[i]!="(")continue;let d=1,j=i+1;while(d){d+=t[j++]=="("?1:-1;}if(t.slice(i,j)===A)size++;}
  bias+=(size%2?-1:1);checks++;
 }
 if(BigInt(bias)!==C.S[n]||BigInt(L[n].length)!==C.R[n])throw Error("explicit mismatch at "+n);
 }
 return checks;
}
function all(){
 const g=games(),c=explicit(10),r=series(300,15);
 return {games:g,rootedEnumeration:c,coefficients:300,firstDifferences:[15,16,17,18].map(i=>String(r.R[i]-r.S[i]))};
}
console.log(JSON.stringify(all(),null,2));
