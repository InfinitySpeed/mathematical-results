'use strict';
const data=require('./witnesses.json');
function independent(bank,bank7){

function det(A){
 const n=A.length,used=Array(n).fill(false);
 function f(i,sgn,p){if(i===n)return sgn*p;let z=0;for(let j=0;j<n;j++)if(!used[j]&&A[i][j]){
  let s=sgn;for(let k=j+1;k<n;k++)if(used[k])s=-s;
  used[j]=true;z+=f(i+1,s,p*A[i][j]);used[j]=false;
 }return z;}
 return f(0,1,1);
}
function row(m,n){return Array.from({length:n},(_,i)=>m>>i&1);}
function coord(A,v,i){return det(A.map((r,j)=>r.map((x,k)=>k===i?v[j]:x)));}
function witness(Bank,P){
 let choices=0,all=0;
 for(const [k,F] of Bank){
  const n=F.rows.length,A=F.rows.map(z=>row(z,n)),D=det(A);
  if(!D||Math.abs(D)!==F.D)throw Error('wrong det');
  const cols=F.T.map(z=>row(z,n));
  for(const z of [1,2,7]){
   const N=P*z+k;
   const residual=Array.from({length:n},(_,i)=>N-cols.reduce((s,v)=>s+v[i],0));
   const u=Array.from({length:n},(_,i)=>coord(A,residual,i)/D);
   if(u.some(v=>!Number.isInteger(v)||v<0))throw Error('nonphysical block');
   for(let j=0;j<n;j++)if(A[j].reduce((s,w,i)=>s+w*u[i],0)+cols.reduce((s,v)=>s+v[j],0)!==N)throw Error('bad row degree');
   all++;
   const distinct=[...new Set(F.T)].map(m=>[row(m,n),F.T.filter(z=>z===m).length]);const v=Array(n).fill(k);
   function check(t){
    if(t===distinct.length){let ok=true;for(let i=0;i<n;i++){const c=coord(A,v,i)/D;if(!Number.isInteger(c)||c<0||c>u[i]){ok=false;break;}}if(ok)throw Error('split exists');choices++;return;}
    const [w,m]=distinct[t];for(let q=0;q<=m;q++){check(t+1);for(let i=0;i<n;i++)v[i]-=w[i];}for(let i=0;i<n;i++)v[i]+=(m+1)*w[i];
   }check(0);
  }
 }
 return{witnesses:Bank.length,checks:all,columnSubsets:choices};
}
function exactSmallProfiles(){
 let count=0,matches=0;
 function good(j,a,b){if(j<=2)return true;const L=j===3?[2]:j===4?[2,3]:[3,4,5];if(L.some(d=>a%d&&b%d))return false;
  const m=Math.min(a,b);return j===3||j===4&&m>=2||j===5&&m>=8&&m!==11;}
 function canon(j,K){const L=j<=2?[]:j===3?[2]:j===4?[2,3]:[3,4,5];return !L.some(d=>K.filter(k=>k%d).length>1)&&!K.some(k=>j===4&&k===1||j===5&&(k<8||k===11));}
 let seed=1278,r=n=>((seed=(Math.imul(seed,69069)+1)>>>0)>>>8)%n;
 for(let a=1;a<=80;a++)for(let b=1;b<=80;b++)for(let j=1;j<=5;j++){
  if(canon(j,[a,b])!==good(j,a,b))throw Error('two-way mismatch');count++;
 }
 function split(j,K){
  if(K.length===1)return true;const [k,...rest]=K;return good(j,k,rest.reduce((s,x)=>s+x,0))&&split(j,rest);
 }
 for(let t=0;t<15000;t++){
  const j=1+r(5),K=Array.from({length:2+r(9)},()=>1+r(190));if(canon(j,K)){if(!split(j,K))throw Error('recursive split');matches++;}
 }
 return{twoWay:count,profiles:15000,validRecursive:matches};
}
function packetChecks(){
 function pack(X,d){
  const Y=[],P=[];for(const x of X){if(x===d)Y.push(x);else P.push(x);}
  const h=Math.max(...X),units=Y.length; if(units<h-1)throw Error('not enough units');
  const packs=[];
  while(P.length>=d){let z=0,m=new Map([[0,-1]]);for(let i=0;i<d;i++){z=(z+P[i])%d;if(m.has(z)){const start=m.get(z)+1;packs.push(P.splice(start,i-start+1).reduce((s,t)=>s+t,0)/d);break;}m.set(z,i);}}
  const reachable=new Set([0]);for(const a of Y.map(x=>1).concat(packs))for(const z of [...reachable])reachable.add(z+a);
  const total=units+packs.reduce((a,b)=>a+b,0);if(reachable.size!==total+1||Math.max(...reachable)!==total)throw Error('gap');
  if(P.length>=d||packs.some(x=>x>h))throw Error('bad packet');
 }
 let count=0,seed=3854,r=n=>((seed=(Math.imul(seed,69069)+1)>>>0)>>>8)%n;
 for(let t=0;t<3500;t++){const h=2+r(24),d=1+r(h),X=Array(h-1).fill(d).concat(Array.from({length:r(68)+1},()=>1+r(h)));pack(X,d);count++;}
 return count;
}
return {six:witness(bank,2520),seven:witness(bank7,12252240),profiles:exactSmallProfiles(),packets:packetChecks()};
}
const result=independent(data.six,data.seven);
if(result.six.witnesses!==41||result.seven.witnesses!==188)throw Error('wrong bank totals');
console.log(JSON.stringify(result,null,2));
