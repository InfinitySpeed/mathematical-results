function scan(q,S,rev=false){
const v=q*q+q+1,g=(a,b)=>b?g(b,a%b):a;
let p=q;for(let i=2;i*i<=q;i++)if(q%i===0){p=i;break;}
let r=q;while(r%p===0)r/=p;
const t=r===1?p:q;
const L=new Int32Array(v),orb=[];
for(let x=0;x<v;x++){if(L[x])continue;let y=x,A=[];do{L[y]=orb.length+1;A.push(y);y=y*t%v;}while(y!==x);orb.push(A);}
let anchors=orb.filter(x=>x.length===1).map(x=>x[0]);
const cap=q+1, stamp=new Int32Array(v);let tag=0;
const distinct=(xs)=>{
 ++tag;
 for(let i=0;i<xs.length;i++)for(let j=0;j<i;j++){
 let d=Math.abs(xs[i]-xs[j]);d=Math.min(d,v-d);
 if(stamp[d]===tag)return false;stamp[d]=tag;
 }return true;
};
let counts=[0,0,0,0],seeds=[];
for(let c=0;c<v;c++){
 let A=[...new Set(S.map(x=>L[(x+c)%v]-1))].flatMap(i=>orb[i]);
 if(A.length>cap||!distinct(A))continue;counts[0]++;
 if(q%3===2){
  // The q-action (order 3) has only 0 fixed; its size condition excludes 0.
  if(A.includes(0))continue;
  counts[1]++;seeds.push(A.sort((x,y)=>x-y));counts[2]++;
 }else if(q%3===1){
  const a=[0,v/3,2*v/3];let found=false;
  for(let k=0;k<3;k++){
   if(A.includes(a[k]))continue;
   let B=[...new Set([...A,...a.filter((_,i)=>i!==k)])];
   if(B.length>cap||!distinct(B))continue;counts[2]++;found=true;seeds.push(B.sort((x,y)=>x-y));
  }if(found)counts[1]++;
 }else{counts[1]++;counts[2]++;seeds.push(A.sort((x,y)=>x-y));}
}
return {q,t,anchors,counts,unique:new Map(seeds.map(a=>[a.join(","),a])).size,seeds};
}
for(const q of [7,9,11,13,17,19,25,27,31,37,41,43,47,49,53,59,61,67,71,73,79,81,83,89,97,101,121,125,127,169,243,289,343]){const r=scan(q,[0,1,3,11]);console.log(q,r.t,r.counts,r.unique);}
