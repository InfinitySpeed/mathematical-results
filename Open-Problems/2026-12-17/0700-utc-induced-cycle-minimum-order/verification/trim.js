
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
function trim(r,mode=0){
  let P=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)P.push([i,j]);
  let best=-1,W=null,nodes=0,passed=0;
  let m=0,AA=Array(r).fill(0);
  for(let id=0;id<2**P.length;id++){
   let id0;
   if(mode){let x=id,m=0;for(let j=0;j<P.length;j++,x>>=1)m=(m<<1)|(x&1);id0=m;}else id0=id;
   const A=AA.fill(0);for(let z=0;z<P.length;z++)if(id0>>z&1){const [i,j]=P[z];A[i]|=1<<j;A[j]|=1<<i;}
   const cap=A.map(z=>r+1-pop(z)),ord=A.map((_,i)=>i);
   if(mode)ord.sort((a,b)=>cap[a]-cap[b]);
   const C=A.map((v,i)=>A.map((w,j)=>r+2+2*(v>>j&1)-pop((v|w)&~((1<<i)|(1<<j)))));
   let q=Array(r).fill(0),ext=Array(r).fill(0);
   function go(i,s,b){
    nodes++;if(i===r){if(s-2<=best)return;passed++;let pairs=P.flatMap(([u,v],j)=>q[u]>0&&q[v]>0?[j]:[]);
    for(let x of pairs)for(let y of pairs){
     let z=Array(r).fill(0);for(let j of [...P[x],...P[y]])z[j]++;
     if(z.some((k,l)=>k>q[l]))continue;
     if(P.some(([u,v],j)=>q[u]+q[v]>C[u][v]+(j===x)+(j===y)))continue;
     best=s-2;W={A:A.slice(),q:q.slice(),P:[P[x],P[y]]};return;
    }return;}
    let v=ord[i],max=cap[v];for(let j=0;j<i;j++){let u=ord[j];max=Math.min(max,C[u][v]+b-q[u]);}
    for(let a=max;a>=0;a--){
     let c=b;for(let j=0;j<i;j++){let u=ord[j];c-=Math.max(0,q[u]+a-C[u][v]);}
     if(c<0)continue;let U=s+a;
     for(let j=i+1;j<r;j++){
      let u=ord[j],B=Math.min(cap[u],C[u][v]+c-a);
      for(let k=0;k<i;k++){let w=ord[k];B=Math.min(B,C[u][w]+c-q[w]);}
      U+=B;
     }
     if(U-2<=best)continue;q[v]=a;go(i+1,s+a,c);
    }
   }
   go(0,0,2);
  }
  return {r,mode,best,W,nodes,passed};
}

const best=[6,10,15,22];
for(let r=3;r<=6;r++){
 const a=trim(r,0),b=trim(r,1);
 if(a.best!==b.best||a.best!==best[r-3])throw Error('replay '+r);
 console.log(JSON.stringify([a,b]));
}
for(let r=5;r<=999;r+=2)if(2*(r-4)*(3*r-9)-(r-5)*(r-2)!==5*(r-5)**2+15*(r-5)+12)throw Error('polynomial');
function ceiling(r){
 if(r<=2)return 4;if(r===3)return 6;
 return r%2?r*(r+1)/2:r*(r+2)/2-2;
}
const sample=[12,14,16,24,50,100,1000,10000].map(m=>{let r=1;while(m>ceiling(r))r++;return [m,m+r];});
if(sample.slice(0,3).map(x=>x[1]).join()!=='17,19,22')throw Error('samples');
console.log(JSON.stringify(sample));
