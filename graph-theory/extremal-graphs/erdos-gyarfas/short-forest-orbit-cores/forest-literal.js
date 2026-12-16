
"use strict";
// Independent computation: recursion on depth sets, all unique symbols retained,
// fixed-length word generation, and SCCs rather than the in/out-degree core.
function symbols(K){
  const maxH=K+(4<<Math.floor(Math.log2(K+1)))-1, D=[new Set([0])];
  for(let h=1;h<=maxH;h++){
    let w=new Set;
    for(let i=h-1;i>=0;i-=4)w.add(i);
    if(h&1)for(let x of D[(h-1)>>1])w.add(2*x+1);
    else for(let x of D[(h>>1)-1])w.add(2*x+2);
    D.push(w);
  }
  let out=[[[0],[],0],[[],[0],-1]];
  for(let h=0;h<=maxH;h++){
    const m=[],d=[];
    for(let i=1;i<=K&&i<=h+1;i++){
      if((h+1-i)%2===0)m.push(i);
      if(D[h].has(i-1))d.push(i);
    }
    out.push([m,d,(h+1)%2]);
  }
  return [...new Map(out.map(a=>[JSON.stringify(a),a])).values()];
}
function fits(K,a,b,d){
  const p2=v=>v>0&&(v&(v-1))===0;
  for(let j=0;j<2;j++)for(let x of a[j])for(let y of b[j]){
    let z=x+y+d;
    if(z<=K&&p2(z+j+1))return false;
  }
  return true;
}



function verify(K){
 const A=symbols(K),w=7;
 for(let a of A)a[3]=[0,1].map(t=>a[t].reduce((x,y)=>x|(1<<y),0));
 const phase=(W)=>W.reduce((p,x,i)=>A[x][0].reduce((z,d)=>z|(1<<((d+i+1)&1)),p),0);
 const comp = Array.from({length:8},(_,d)=>A.map(a=>A.map(b=>fits(K,a,b,d))));
 let W=[[[]]];
 for(let l=1;l<=7;l++)W.push(W[l-1].flatMap(z=>A.flatMap((_,i)=>z.every((j,k)=>comp[l-1-k][i][j])?[z.concat(i)]:[])));
 const just=(es)=>{
   const f=new Map(es.map(x=>[JSON.stringify(x.slice(0,3)),x]));const v=[...f.values()];
   for(let x of v)x[3]=[0,1].map(t=>x[t].reduce((m,d)=>m|(1<<d),0));
   return v.filter((x,i)=>!v.some((y,j)=>j!==i&&x[2]===y[2]&&(x[3][0]&y[3][0])===y[3][0]&&(x[3][1]&y[3][1])===y[3][1]));
 };
 const uniq=x=>[...new Set(x.filter(d=>d<=K))].sort((a,b)=>a-b);
 function shift(z,d){return [0,1].map(t=>z[t].map(x=>x+d));}
 const sites=(z,L=0)=>[0,1].map(t=>uniq(z.flatMap((j,k)=>A[j][t].map(x=>x+k+1+L))));
 const ray=just(W[w].map(z=>[...sites(z),phase(z)]));
 if(ray.some(z=>z[2]!==1&&z[2]!==2))throw Error("phase ray");
 const adj=ray.map(a=>ray.map(b=>fits(K,a,b,0)));
 const pair=just(ray.flatMap((a,i)=>ray.slice(i).flatMap((b,j)=>adj[i][i+j]?
  [[...([0,1].map(t=>uniq(a[t].concat(b[t])))),a[2]|b[2]]]:[])));
 if(K===15){
 const out={};
 for(let L=1;L<=7;L++){
  let ct=0,goal=(r,p)=>r===0||r===p;
  const adj=ray.map(a=>ray.map(b=>fits(K,a,b,L)));
  for(const z of W[L-1]){
   const pp=phase(z),X=ray.flatMap((x,i)=>z.every((k,j)=>fits(K,x,A[k],j+1))?[i]:[]),
        Y=ray.flatMap((x,i)=>z.every((k,j)=>fits(K,x,A[k],L-1-j))?[i]:[]);
   for(let x of X)for(let y of Y)if(adj[x][y]){
    ct++;let a=ray[x][2],b=ray[y][2];if(a!==((L&1)?3^b:b)||!goal(pp,a))throw Error("short incoherence");
   }
  }out[L]=ct;
 }
 return {K,windows:W[w].length,ray:ray.length,pair:pair.length,out};
 }
 function arm(L,ends=pair){
 let out=[];
 for(const z of W[L-1]){
   const q=sites(z),pp=phase(z);
   for(const v of ends)if(z.every((j,k)=>fits(K,v,A[j],L-1-k))){
    let ph=pp|((L&1)?3^v[2]:v[2]);if(ph===3)continue;
    const r=shift(v,L);out.push([uniq(q[0].concat(r[0])),uniq(q[1].concat(r[1])),ph]);
   }
 }
 return just(out);
 }
 const limbs=Array.from({length:8},(_,j)=>j?arm(j):[]);
 let out={};
 for(let i=1;i<=7;i++)for(let j=i;j<=7;j++){
 let n=0;
 for(const x of ray){
  const u=limbs[i].filter(y=>y[2]===x[2]&&fits(K,x,y,0)),v=limbs[j].filter(y=>y[2]===x[2]&&fits(K,x,y,0));
  for(const a of u)for(const b of v)if(fits(K,a,b,0)){n++;if(x[2]!==2||i%2||j%2)throw Error("unwanted fork");}
 }
 out[[i,j]]=n;
 }
 
function merge(X,Y){
 return just(X.flatMap(x=>Y.flatMap(y=>x[2]===y[2]&&fits(K,x,y,0)?
 [[uniq(x[0].concat(y[0])),uniq(x[1].concat(y[1])),x[2]]]:[])));
}
for(let L=1;L<=7;L++)if(merge(pair,arm(L,ray)).some(x=>x[2]!==2))throw Error("phase at endpoint");
const ge=(a,b)=>a[2]===b[2]&&b[0].every(x=>a[0].includes(x))&&b[1].every(x=>a[1].includes(x));
const close=(F,E,counts)=>{
 for(let i=0;i<32;i++){
  counts.push(F.length);
  const G=just(F.concat(E.flatMap(L=>merge(arm(L,F),ray))));
  if(G.every(x=>F.some(y=>ge(x,y))))return F;F=G;
 }throw Error("no closure");
};
let even=[],odd=[];
let F=close(pair.filter(x=>x[2]===2),[2,4,6],even);
let G=close(just([1,3,5,7].flatMap(L=>merge(arm(L,F),ray))),[1,2,3,4,5,6,7],odd);
if(merge(G,ray).length)throw Error("odd short chain closes");
return {K,windows:W[w].length,ray:ray.length,pair:pair.length,limbs:limbs.map(x=>x.length),out,even,odd,closing:0};

}
const result=[verify(15),verify(31)];

console.log(JSON.stringify(result));
