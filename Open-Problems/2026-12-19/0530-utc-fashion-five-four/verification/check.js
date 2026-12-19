
const cand=[];
for(let a=2;a<=5;a++)for(let b=a;b<=5;b++)for(let c=b;c<=5;c++)for(let d=c;d<=5;d++){
 const r=[a,b,c,d];
 if(r.reduce((x,y)=>x+y,0)>=10&&r.reduce((t,x)=>t+12*x/(x-1),0)>80)cand.push(r.join(""));
}
if(cand.join()!=="2224,2225,2233,2234,2235")throw Error(cand);
const f=s=>Math.ceil(3*s/4);
function matrix(s,d){
 const C=[];for(let a=0;a<=s;a++)for(let b=0;b<=s-a;b++)for(let c=0;c<=s-a-b;c++)C.push([a,b,c,s-a-b-c]);
 const memo=new Set;let states=0;
 function rec(r,A){
  if(r===5)return true;
  const key=r+"|"+A.map(([t,h])=>t+":"+h).sort().join(";");if(memo.has(key))return false;
  memo.add(key);states++;
  for(let a of C){const b=A.map(([t,h],j)=>a[j]?[t+a[j],h?Math.min(h,a[j]):a[j]]:[t,h]);
   if(b.some(([t,h])=>t-h>d))continue;if(rec(r+1,b))return true;
  }return false;
 }
 return [rec(0,Array.from({length:4},()=>[0,0])),states];
}
function literal(s,d){
 const n=s*5,a=Array(n).fill(-1),degree=Array(n).fill(0);let nodes=0;
 function rec(i,used){
   nodes++;if(i===n)return true;
   for(let c=0;c<Math.min(4,used+1);c++){
    let L=[];for(let j=0;j<i;j++)if(Math.floor(j/s)!==Math.floor(i/s)&&a[j]===c)L.push(j);
    if(L.length>d||L.some(j=>degree[j]===d))continue;
    a[i]=c;degree[i]=L.length;for(let j of L)degree[j]++;
    if(rec(i+1,Math.max(used,c+1)))return true;
    for(let j of L)degree[j]--;a[i]=-1;degree[i]=0;
   }return false;
 }
 return [rec(0,0),nodes];
}
let massChecks=0,literalChecks=0,st=0,nt=0;
for(let s=1;s<=8;s++)for(let d=f(s)-1;d<=f(s);d++){
 const [yes,n]=matrix(s,d);massChecks++;st+=n;
 if(yes!==(d>=f(s)))throw Error("matrix "+[s,d,yes,n]);
 if(s<=4){const [ans,l]=literal(s,d);literalChecks++;nt+=l;if(ans!==yes)throw Error("literal");}
}
let witness=0;
for(let s=1;s<=300;s++){
 const h=f(s),X=[[h,0,s-h,0],[h,0,s-h,0],[0,h,s-h,0],[0,h,s-h,0],[0,0,0,s]];
 let worst=0;
 for(let i=0;i<5;i++){
  if(X[i].reduce((x,y)=>x+y,0)!==s)throw Error("row");
  for(let j=0;j<4;j++)if(X[i][j])worst=Math.max(worst,X.reduce((t,r,i2)=>t+(i2!==i?r[j]:0),0));
 }
 if(worst!==h)throw Error("witness");witness++;
}
const out={cand,massChecks,st,literalChecks,nt,witness};console.log(JSON.stringify(out));
