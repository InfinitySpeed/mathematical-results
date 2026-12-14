'use strict';
const S=[12,6,12,18,24,-8,0,8];
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]], nt=(x)=>[-x[0],-x[1]], sub=(x,y)=>add(x,nt(y)), scale=(x,k)=>[x[0]*k,x[1]*k], C=b=>[0,b], one=C(1),zero=C(0), val=(x,t)=>x[0]*t+x[1];
function check(v,r,T,flips=[]){
 const n=[24,r],[a,l,m,h,s,d,e,f]=v.map((b,i)=>[S[i],b]);
 const minus=sub(nt(n),one), plus=scale(n,2);
 const after=x=>add(x,one),before=x=>sub(x,one);
 const cmp=(a,b)=>{ const z=sub(a,b), now=val(z,T);if(now<0&&z[0]>0||now>0&&z[0]<0)throw Error('unstable order '+[...a,...b,T]);return now||z[0];};
 function box([x0,x1],[y0,y1],[s0,s1],[d0,d1]){
   const lower=[[0,x0],[-1,s0],[1,d0]],upper=[[0,x1],[-1,s1],[1,d1]], expr=lower.concat(upper);
   let cuts=[y0,after(y1)];
   for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(expr[i][0]!==expr[j][0]){
      const c=sub(expr[j][1],expr[i][1]),g=expr[i][0]-expr[j][0];
      if(c[0]%g)throw Error('not integral slope');
      cuts.push([c[0]/g,Math.floor(c[1]/g)],[c[0]/g,Math.floor(c[1]/g)+1]);
   }
   cuts.sort(cmp);
   for(let i=1;i<cuts.length;i++)if(cmp(cuts[i-1],cuts[i])>0)throw Error('out of order');
   let coeff=[0,0,0];
   for(let i=0;i+1<cuts.length;i++){
      const from=cuts[i],to=cuts[i+1];
      if(cmp(from,to)===0||cmp(from,y0)<0||cmp(to,after(y1))>0)continue;
      const ord=(A,B)=>cmp(add(scale(from,A[0]),A[1]),add(scale(from,B[0]),B[1]));
      lower.sort(ord);upper.sort(ord);
      const [gB,bB]=upper[0],[gA,bA]=lower[2];
      const nrows=sub(to,from), f0=add(scale(from,gB-gA),sub(bB,bA));
      if(cmp(f0,zero)<0)continue;
      const sample=t=>{const k=val(nrows,t);return k*(val(f0,t)+1)+(gB-gA)*k*(k-1)/2;};
      const p=sample(0),q=sample(1),r=sample(2),j=(r-2*q+p)/2;
      coeff[0]+=j;coeff[1]+=q-p-j;coeff[2]+=p;
   }
   return coeff;
 }
 const sum=arr=>[0,1,2].map(i=>arr.reduce((s,z)=>s+z[i],0));
 const white=[],black=[];
 for(const X of [[zero,before(l)],[m,before(h)]])for(const D of [[d,e],[f,n]])white.push(box(X,[zero,before(a)],[zero,s],D));
 for(const X of [[l,before(m)],[h,before(n)]])for(const D of [[minus,before(d)],[after(e),before(f)]])black.push(box(X,[a,before(n)],[after(s),plus],D));
 for(const D of flips){
   const oldWhite=(cmp(D,d)>=0&&cmp(D,e)<=0)||cmp(D,f)>=0;
   for(const X of [[zero,before(l)],[m,before(h)]])
     white.push(box(X,[zero,before(a)],[zero,s],[D,D]).map(c=>oldWhite?-c:c));
   for(const X of [[l,before(m)],[h,before(n)]])
     black.push(box(X,[a,before(n)],[after(s),plus],[D,D]).map(c=>oldWhite?c:-c));
 }
 return [sum(white),sum(black)];
}
const templates=[{"r":0,"v":[0,0,0,0,-1,1,0,1],"T":2,"p":[[84,0,0],[84,0,0]],"fs":[]},{"r":1,"v":[1,-1,-1,1,0,-1,-1,-1],"fs":[[0,-1],[0,-2]],"T":2,"p":[[84,6,3],[84,8,-5]]},{"r":2,"v":[1,0,1,1,1,-1,-1,0],"T":2,"p":[[84,14,0],[84,14,0]],"fs":[]},{"r":3,"v":[2,0,0,2,2,-2,-1,0],"fs":[[0,-2],[0,-4]],"T":2,"p":[[84,20,4],[84,22,-4]]},{"r":4,"v":[2,1,1,2,3,-1,-1,1],"T":2,"p":[[84,28,2],[84,28,2]],"fs":[]},{"r":5,"v":[3,0,1,3,4,-2,0,0],"fs":[[0,-1],[0,-2]],"T":2,"p":[[84,34,7],[84,36,-1]]},{"r":6,"v":[3,1,2,4,5,-2,-1,2],"T":2,"p":[[84,42,5],[84,42,5]],"fs":[]},{"r":7,"v":[4,1,2,5,6,-3,-1,1],"fs":[[0,-2],[0,-3]],"T":2,"p":[[84,48,10],[84,50,2]]},{"r":8,"v":[4,1,3,6,7,-3,-1,3],"T":2,"p":[[84,56,9],[84,56,9]],"fs":[]},{"r":9,"v":[5,1,3,6,8,-4,0,2],"fs":[[0,-2],[0,-3]],"T":2,"p":[[84,62,15],[84,64,7]]},{"r":10,"v":[5,2,5,7,9,-4,-1,3],"T":2,"p":[[84,70,14],[84,70,14]],"fs":[]},{"r":11,"v":[6,1,4,8,10,-4,-1,2],"fs":[[0,-3]],"T":2,"p":[[84,76,20],[84,78,12]]},{"r":12,"v":[6,3,6,9,11,-3,0,5],"T":2,"p":[[84,84,21],[84,84,21]],"fs":[]},{"r":13,"v":[6,2,5,10,12,-5,-1,3],"fs":[[0,-1],[-8,-5]],"T":2,"p":[[84,90,27],[84,92,19]]},{"r":14,"v":[7,3,7,10,13,-5,-1,4],"T":2,"p":[[84,98,28],[84,98,28]],"fs":[]},{"r":15,"v":[8,3,6,11,14,-6,-1,4],"fs":[[0,-3],[0,-4]],"T":2,"p":[[84,104,35],[84,106,27]]},{"r":16,"v":[8,4,7,11,15,-5,-1,5],"T":2,"p":[[84,112,37],[84,112,37]],"fs":[]},{"r":17,"v":[9,3,7,13,16,-6,-1,4],"fs":[[0,-1],[0,-2]],"T":2,"p":[[84,118,45],[84,120,37]]},{"r":18,"v":[9,4,8,13,17,-6,-1,6],"T":2,"p":[[84,126,47],[84,126,47]],"fs":[]},{"r":19,"v":[10,4,8,14,18,-7,-1,5],"fs":[[0,-2],[0,-4]],"T":2,"p":[[84,132,55],[84,134,47]]},{"r":20,"v":[10,4,9,15,19,-7,-1,7],"T":2,"p":[[84,140,58],[84,140,58]],"fs":[]},{"r":21,"v":[11,4,9,16,20,-8,-1,6],"fs":[[0,-2],[0,-3]],"T":2,"p":[[84,146,67],[84,148,59]]},{"r":22,"v":[11,5,11,16,21,-8,-1,7],"T":2,"p":[[84,154,70],[84,154,70]],"fs":[]},{"r":23,"v":[12,5,10,17,22,-8,-1,6],"fs":[[0,-2],[0,-3]],"T":2,"p":[[84,160,80],[84,162,72]]}];

function literal(r,v,fs,t){
 const n=24*t+r,[a,l,m,h,s,d,e,f]=v.map((z,i)=>z+S[i]*t), flips=new Set(fs.map(([g,z])=>g*t+z));
 if(flips.size!==fs.length)throw Error('duplicate flips');
 const used=[Array.from({length:4},()=>new Set),Array.from({length:4},()=>new Set)];
 const totals=[0,0];
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const k=x-y, base=(d<=k&&k<=e)||k>=f;
   const bits=[y<a,x<l||m<=x&&x<h,x+y<=s,base!==flips.has(k)];
   if(!bits.every(z=>z===bits[0]))continue;
   const c=bits[0]?0:1;
   [y,x,x+y,k].forEach((z,i)=>used[c][i].add(z));totals[c]++;
 }
 for(let i=0;i<4;i++)for(const v of used[0][i])if(used[1][i].has(v))throw Error('attack');
 return totals;
}
let controls=0,cells=0;
for(const {r,v,fs,p,T} of templates){
 if(T!==2)throw Error('uniform range');
 for(let i=0;i<fs.length;i++)for(let j=0;j<i;j++){
   const z=sub(fs[i],fs[j]);if(val(z,T)===0||val(z,T)*z[0]<0)throw Error('possible duplicate flips');
 }
 const cert=check(v,r,T,fs);
 if(JSON.stringify(cert)!==JSON.stringify(p))throw Error('bad certificate for r '+r);
 const q=Math.floor(7*r*r/48);
 const expected=r%2?[[84,7*r-1,q+4-(r===5||r===9?0:1)],[84,7*r+1,q-4-(r===5||r===9?0:1)]]:[[84,7*r,q],[84,7*r,q]];
 if(JSON.stringify(expected)!==JSON.stringify(cert))throw Error('wrong polynomial');
 for(let t=2;t<=8;t++){
   const n=24*t+r;controls++;cells+=n*n;
   const p=literal(r,v,fs,t);
   if(p.some((x,i)=>x!==cert[i][0]*t*t+cert[i][1]*t+cert[i][2]))throw Error('literal disagreement');
 }
}
const say=x=>typeof text==='function'?text(x):console.log(JSON.stringify(x));
say({residues:24,symbolicQuadratics:48,controls,cells,floorWitnessesOnOddBoards:[101,105]});