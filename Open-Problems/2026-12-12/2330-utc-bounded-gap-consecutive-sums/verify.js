'use strict';
function ck(x){if(!x)throw Error('assertion');}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function direct(a,d){
  const was=new Set();
  for(let n=1;;n++){
    let t=0;
    for(let i=n-1;i>=0;i--){
      t+=a+i*d;
      if(was.has(t))return n;
      was.add(t);
    }
  }
}
function adjacent(a){
  let out=Infinity;
  for(let r=1;r<out;r++){
    let v=(r-a%r)%r;
    let u=(a+v)/r+1+v;
    out=Math.min(out,Math.max(u+r,v+r+1));
  }
  return out;
}
function constructive(a){
  let s=Math.sqrt(a),r=Math.ceil(s),m=r+Math.ceil(a/r);
  // last integer r on the lower side of crossing m
  while((r+1)*(m-r-1)>=a)r++;
  let v=r*(m-r)-a;
  ck(v>=0&&v<r);
  const u=m-r+1+v,n=u+r;
  ck(BigInt(r)*BigInt(2*a+2*u+r-1)===BigInt(r+1)*BigInt(2*a+2*v+r));
  return n;
}
function exact(a,K){
  let best=a,nodes=0,witness=[a],seq=[a],seen=new Set(seq);
  function dfs(){
    nodes++;const z=seq.at(-1);
    if(z>best){best=z;witness=seq.slice();}
    for(let t=z+1;t<=z+K;t++){
      let x=t,add=[t],ok=!seen.has(t);
      for(let j=seq.length-1;ok&&j>=0;j--){
        x+=seq[j]; if(seen.has(x))ok=false; else add.push(x);
      }
      if(ok){ for(const s of add)seen.add(s);seq.push(t);dfs();seq.pop();for(const s of add)seen.delete(s);}
    }
  }
  dfs();return {best,nodes,witness};
}
function stage1(){
 let count=0,maxDelta=0,distinct=0;
 for(let a=1;a<=6000;a++){
   let n=direct(a,1),p=adjacent(a);
   ck(n<=p); if(n!=p)distinct++;
   ck(n>=2*Math.sqrt(a)+1);
   if(a>=256){let c=constructive(a);ck(p<=c&&c<=2*Math.sqrt(a)+4*a**.25+8&&n===p);}
   maxDelta=Math.max(maxDelta,n-2*Math.sqrt(a));
   count++;
 }
 return {count,distinct,maxDelta};
}
function stage2(){
 let count=0,improve=0,constructionWins=0,max=0;
 for(let a=1;a<=220;a++)for(let d=1;d<=30;d++){
   const D=d/gcd(a,d),B=D*a/d+D*(D-1)/2;
   let n=direct(a,d); ck(n>=Math.ceil(2*Math.sqrt(B)+D-1e-10));
   if(a>=d){
     let prev=a+d*(Math.floor(2*Math.sqrt(a/d-1))-1);
     let bound=a+d*(Math.max(1,Math.ceil(2*Math.sqrt(B)+D-1e-10)-1)-1);
     if(bound>prev)improve++;
   }
   count++;
 }
 return {count,improve};
}
function stage3(){
 let rows=[];
 for(let K=2;K<=4;K++){
   let lim=K===2?35:K===3?10:5;
   for(let a=1;a<=lim;a++){
     const x=exact(a,K);let ap=0;
     for(let d=1;d<=K;d++)ap=Math.max(ap,a+d*(direct(a,d)-2));
     ck(x.best>=ap);
     rows.push([a,K,x.best,ap,x.nodes,x.witness]);
   }
 }
 return rows;
}
function stage4(){
 let rows=[];
 for(let s of [100,1000,10000,100000,1000000,10000000]){
   for(let off=0;off<=12;off++)for(let d of [0,1,2,3]){
     let a=s*s+Math.floor(s*off/6)+d;
     ck(constructive(a)<=2*Math.sqrt(a)+4*a**.25+8);rows.push(a);
   }
 }
 return {count:rows.length};
}
if(typeof module!=='undefined')module.exports={stage1,stage2,stage3,stage4,direct,adjacent,constructive,exact};

function generalWitness(a,d) {
 let q=d/gcd(a,d),B=q*a/d+q*(q-1)/2,S=Math.sqrt(B);
 let r=1+q*Math.max(0,Math.ceil((S-1)/q));
 const Fceil=r+Math.ceil(B/r);
 const mod=(a,b)=>((a%b)+b)%b;
 let T=Fceil+mod(B+1-Fceil,q);
 while((r+q)*(T-r-q)>=B)r+=q;
 let m=T-r,v=(r*m-B)/q,u=v+q+m,n=u+r;
 ck(Number.isInteger(v)&&v>=0&&u+r>=v+r+q);
 const A=BigInt(a),D=BigInt(d);
 function twice(i,j){return BigInt(j)*(2n*A+D*BigInt(2*i+j-1));}
 ck(twice(u,r)===twice(v,r+q));
 if(S>=16*q)ck(n<=2*S+4*Math.sqrt(q*S)+6*q);
 return [n,q];
}
function stage5(){
 let count=0,minGap=0;
 for(let a=1;a<=220;a++)for(let d=1;d<=30;d++){const [n,q]=generalWitness(a,d);let trueN=direct(a,d);ck(trueN<=n);minGap=Math.max(minGap,n-trueN);count++;}
 return {count,largestWitnessSlack:minGap};
}
function independentBfs(a,K){
 let q=[[a]],best=a,nodes=0;
 while(q.length){
   let nxt=[];
   for(let A of q){
     nodes++;best=Math.max(best,A.at(-1));
     for(let step=1;step<=K;step++){
       let B=A.concat(A.at(-1)+step),p=[0];for(let x of B)p.push(p.at(-1)+x);
       let all=new Set();for(let i=0;i<B.length;i++)for(let j=i+1;j<=B.length;j++)all.add(p[j]-p[i]);
       if(all.size===B.length*(B.length+1)/2)nxt.push(B);
     }
   }
   q=nxt;
 }
 return [best,nodes];
}
function replay(){
 const one=stage1(),two=stage2(),rows=stage3(),four=stage4(),general=stage5();
 for(const [a,K,value,ap,nodes] of rows){
   const b=independentBfs(a,K);ck(b[0]===value&&b[1]===nodes);
 }
 const n=rows.reduce((s,x)=>s+x[4],0),ap=rows.filter(x=>x[2]>x[3]).length;
 console.log(JSON.stringify({one,two,table:{cases:rows.length,prefixes:n,strictlyBeatBestProgression:ap},four,general},null,2));
 return rows;
}
if(typeof require!=='undefined'&&require.main===module)replay();
