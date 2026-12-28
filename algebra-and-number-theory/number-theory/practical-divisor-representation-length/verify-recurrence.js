"use strict";
function fac(n){let f=[];for(let p=2;p*p<=n;p++)if(n%p===0){let q=1,e=0;while(n%p===0){n/=p;q*=p;e++;}f.push({p,q,e});}if(n>1)f.push({p:n,q:n,e:1});return f;}
function divs(n,unit){let d=[1];for(let o of fac(n)){let b=d.slice();if(unit)d=d.concat(b.map(x=>x*o.q));else{let q=1;for(let j=1;j<=o.e;j++){q*=o.p;d=d.concat(b.map(x=>x*q));}}}return d.sort((a,b)=>a-b);}
function knap(d,lim){let a=new Uint16Array(lim+1);a.fill(65535);a[0]=0;for(let x of d)for(let j=lim;j>=x;j--)if(a[j-x]+1<a[j])a[j]=a[j-x]+1;return a;}
function prime(n){if(n<2)return false;for(let p=2;p*p<=n;p++)if(n%p===0)return false;return true;}
let prefixes=0,regimes=0,states=0,exactGap=0,near=0,wide=0,cap=0;let checks=[];
for(let N=1;N<=400;N++)for(let unit of [false,true]){
 let d=divs(N,unit),S=d.reduce((s,x)=>s+x,0),L=knap(d,S);if(L.includes(65535))continue;prefixes++;
 let h=Math.max(...L.slice(0,N+1));if(N===1)h=1;
 for(let q=2;q<=S+1;q++)if(prime(q)&&N%q!==0&&q>fac(N).map(o=>unit?o.q:o.p).reduce((m,x)=>Math.max(m,x),1)){
  if(N*q>25000)continue;let m=N*q;let A=knap(divs(m,unit),m),M=0;
  for(let R=0;R<=m;R++){
   let j=Math.floor(R/q),r=R%q,best=65535;
   for(let k=0;k<=j && r+k*q<=S;k++)if(j-k<=N)best=Math.min(best,L[r+k*q]+L[j-k]);
   if(best!==A[R])throw Error("exact recurrence");
   states++;M=Math.max(M,best);
  }
  if(q>S/2+0.5&&N>2){
   if(M<h+L[q-1]||M>h+d.length)throw Error("near-sum bound");
   near++;
   if(q===S+1){if(M!==h+d.length)throw Error("exact");exactGap++;}
  } else wide++;
  regimes++;if(M>cap){cap=M;checks.push({N,q,unit,M,S,terms:d.length});}
 }
}
console.log(JSON.stringify({prefixes,regimes,states,exactGap,near,wide,cap,checks}));