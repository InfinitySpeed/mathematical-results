
function toyCounts(){
 const g=12, A=4,B=3;
 const ds=[2,4,6,12], E=[1,2,1,2], F=[0,0,1,1];
 const S=[ [2,3,1],[0,2,3],[0,1,2],[0,1,3] ];
 const mod=(a,b)=>a-b*Math.floor(a/b), bit=(U,x)=>(U>>x)&1;
 const iso=U=>Math.min(...Array.from({length:24},(_,j)=>Array.from({length:g},(_,x)=>bit(U,mod((j<g?x:-x)+j%g,g))<<x).reduce((a,b)=>a|b,0)));
 const Uc=[...new Set(Array.from({length:(1<<g)-1},(_,x)=>iso(x+1)))].filter(U=>U>0&&U<(1<<g)-1);
 const score=(n)=>Math.max(0,2*n-1);
 const widths=(U,p,r)=>Array.from({length:r},(_,j)=>Array.from({length:g},(_,x)=>bit(U,x)&&x%p[0]===p[1]&&x%r===j).filter(Boolean).length);
 function bound(U,shape,mode){
  let ans=0;
  if(mode===2){
   const w=Array.from({length:A},(_,i)=>Array.from({length:g},(_,x)=>bit(U,x)&&x%A===i).filter(Boolean).length);
   for(let j=1;j<=B;j++){
    const b=j<=1?1:0;
    for(let i=1;i<=A/2;i++){
      let total=0;
      for(let d of shape){
       const den=2**E[d]; let c=0;
       for(let r=0;r<den;r++)c=Math.max(c,w.filter((y,x)=>y>=j&&x%den===r).length);
       if(i<=c&&F[d]<=b)total++;
      }
      ans+=score(total);
    }
   }
  } else {
   const w=[0,1].map(s=>widths(U,[2,s],B));
   for(let i=1;i<=A/2;i++){
    const a=i<=1?2:1;
    for(let j=1;j<=B;j++){
     let total=0;
     for(let d of shape){
      const den=3**F[d];let c=0;
      if(mode===0)c=Math.min(B/den,Math.max(...w.map(row=>row.filter(y=>y>=i).length)));
      else for(let r=0;r<den;r++) c=Math.max(c,...w.map(row=>row.filter((y,x)=>y>=i&&x%den===r).length));
      if(j<=c&&E[d]<=a)total++;
     }
     ans+=score(total);
    }
   }
  }
  return ans;
 }
 const list=[];
 for(let shape of S)for(let U of Uc){
  if(U%11!==shape.reduce((x,y)=>x+y,0)%11)continue;
  const points=Array.from({length:g},(_,x)=>x).filter(x=>bit(U,x));if(points.length<2||points.length>10)continue;
  let actual=0,n=0;
  for(let a=0;a<ds[shape[0]];a++)for(let b=0;b<ds[shape[1]];b++)for(let c=0;c<ds[shape[2]];c++){
   let agree=points.reduce((s,x)=>s+score(Number(x%ds[shape[0]]===a)+Number(x%ds[shape[1]]===b)+Number(x%ds[shape[2]]===c)),0);
   actual=Math.max(actual,agree);n++;
  }
  const b0=bound(U,shape,0),b1=bound(U,shape,1),b2=bound(U,shape,2);
  if(actual>b0||actual>b1||actual>b2||b1>b0)throw Error(JSON.stringify({U,shape,actual,b0,b1,b2}));
  list.push([U,shape.map(i=>ds[i]).join(";"),n,actual,b0,b1,b2]);
 }
 return list;
}
const res=toyCounts();

if(res.length!==77 || res.reduce((s,x)=>s+x[2],0)!==10608 || res.filter(x=>Math.min(x[5],x[6])<x[4]).length!==16)throw Error('wrong counts');
console.log('77 exact residual patterns, 10608 placements, 16 strict improvements');
