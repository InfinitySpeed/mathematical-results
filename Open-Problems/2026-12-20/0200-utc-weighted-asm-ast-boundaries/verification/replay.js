console.log((()=>{
const assert=(x,m)=>{if(!x)throw Error(m)};
const add=(a,b)=>{let r=Array(Math.max(a.length,b.length)).fill(0n);for(let i=0;i<r.length;i++)r[i]=(a[i]??0n)+(b[i]??0n);return r;};
const mul=(a,b)=>{if(!a.length||!b.length)return [];let r=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r;};
const qn=n=>Array.from({length:Math.max(n,0)},()=>1n);
const shift=(a,k)=>a.length?Array(k).fill(0n).concat(a):[];
const fmt=a=>a.map(String).join(',');
function perm(n,l,r){if(!n)return [1n];if(l+r>=n)return [];return shift(mul(qn(n-l-r),perm(n-1,Math.max(0,l-1),Math.max(0,r-1))),l);}
function path(n,l,r){let f=[[1n]];for(let j=1;j<n;j++){
 let B=Array(j+1).fill(null).map(()=>[]),L=+(j<=n-1-l),R=+(j<=n-1-r);
 for(let h=0;h<f.length;h++)for(let a=0;a<=L;a++)for(let b=0;b<=R;b++){let w=h+a+b-1;if(w<0)continue;B[w]=add(B[w],mul(qn(w+1),shift(f[h],b*j)));}
 f=B;
 }return f[0];
}
function qbin(n,k){if(k<0||k>n)return [];if(k===0||n===k)return [1n];return add(qbin(n-1,k),shift(qbin(n-1,k-1),n-k));}
function stateFormula(n,h){if(h>n)return [];let r=[1n];for(let j=1;j<=n+1;j++)r=mul(r,qn(j));return shift(mul(r,qbin(n,h)),h*(h+1)/2);}
let checks=0,fstate=0;
for(let n=1;n<=19;n++)for(let l=0;l<n;l++)for(let r=0;r<n;r++){
 let a=perm(n,l,r),b=path(n,l,r);assert(fmt(a)===fmt(b),'polynomial');checks++;
}
for(let j=1;j<=22;j++)for(let h=0;h<=j;h++){
 const l=mul(qn(h+1),add(add(stateFormula(j-1,h+1),mul(stateFormula(j-1,h),[1n,...Array(j-1).fill(0n),1n])),h?shift(stateFormula(j-1,h-1),j):[]));
 assert(fmt(l)===fmt(stateFormula(j,h)),'state formula');fstate++;}
return {checks,fstate};
})());
console.log((()=>{
const assert=(x,m)=>{if(!x)throw Error(m)};
function pc(x){let z=0;while(x){x&=x-1;z++;}return z;}
function enumerate(n,ast){
 const w=ast?2*n-1:n,all=(1<<w)-1;let R=[],hist=new Map(),nodes=0,cnt=0;
 for(let i=0;i<n;i++){
 let lo=ast?i:0,hi=ast?w-i-1:w-1,L=hi-lo+1,p=[];
 for(let m=1;m<1<<L;m++){let j=0,A=0,B=0,a=L,b=-1;
  for(let k=0;k<L;k++)if(m>>k&1){if(!(j++&1))A|=1<<(lo+k);else B|=1<<(lo+k);a=Math.min(a,k);b=k;}
  if(!(j&1))continue;let mask=0,par=0;for(let j=lo;j<w;j++){par^=(A|B)>>j&1;mask|=par<<j;}
  p.push([A,B,mask,ast?lo+a:i+a,ast?w-1-lo-b:i+w-1-b,pc(B)]);
 }
 R.push(p);}
 function go(i,S,l,r,m,z){
  nodes++;if(i===n){if(!ast&&S!==all)throw Error('matrix end');cnt++;let k=[l,r,m,z].join(',');hist.set(k,(hist.get(k)??0)+1);return;}
  for(const [a,b,P,u,v,k] of R[i]){if((a&S)||(b&~S))continue;go(i+1,S^a^b,Math.min(l,u),Math.min(r,v),m+k,z+pc(P&S));}
 }
 go(0,0,n-1,n-1,0,0);
 return{cnt,hist,nodes};
}
function match(a,b){if(a.size!==b.size)return false;return [...a].every(([k,v])=>b.get(k)===v);}

function bottom(n,T){
 const w=T?2*n-1:n,cols=Array(w).fill(0),N=Array.from({length:n},()=>[]),ans=new Map();let total=0,nodes=0;
 function calc(){total++;let m=0,l=n-1,r=n-1,z=0;
  for(let i=0;i<n;i++)for(const [a,s] of N[i]){
    if(s<0)m++;
    l=Math.min(l,(T?0:i)+a);r=Math.min(r,(T?0:i)+w-1-a);
    for(let j=0;j<i;j++)for(const [b,t] of N[j])if(b>=a)z+=s*t;
  }
  let k=[l,r,m,z].join(',');ans.set(k,(ans.get(k)??0)+1);
 }
 function descend(i){
  nodes++;if(i<0){if(cols.some(x=>x<0))return;calc();return;}
  const lo=T?i:0,hi=T?w-i-1:w-1;
  function row(j,sign){
   if(sign===-1)descend(i-1); // nonzero row starts and ends with +1
   for(let q=j;q<=hi;q++){let t=cols[q];
    if(t===sign||!T&&!t&&sign<0)continue;
    cols[q]=sign;N[i].push([q,sign]);row(q+1,-sign);N[i].pop();cols[q]=t;
   }
  }
  row(lo,1);
 }
 descend(n-1);return{ans,total,nodes};
}
const H=[];const hits=[];
for(let n=1;n<=7;n++){
 const a=enumerate(n,false),b=enumerate(n,true);
 const eq=match(a.hist,b.hist);H.push([n,a.cnt,b.cnt,a.nodes,b.nodes,a.hist.size,b.hist.size,eq]);
 if(!eq)for(const k of new Set([...a.hist.keys(),...b.hist.keys()]))if(a.hist.get(k)!==b.hist.get(k))hits.push([n,k,a.hist.get(k)??0,b.hist.get(k)??0]);
}
let data=[];for(let n=1;n<=6;n++)for(const ast of [false,true]){const A=enumerate(n,ast),B=bottom(n,ast);assert(match(A.hist,B.ans),'independent literal '+n+' '+ast);data.push([n,ast,B.total,B.nodes]);}return {H,hits,data};
 })());
