
function qplane(p){
 let points=[];
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++){
  let first=a||b||c;if(first===1)points.push([a,b,c]);
 }
 let m=points.length;if(m!==p*p+p+1||2*m>30)throw Error('control uses 32-bit masks');
 const dot=(u,v)=>u.reduce((a,x,i)=>a+x*v[i],0)%p;
 const A=Array(2*m).fill(0);
 for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(dot(points[i],points[j])){
  A[i]|=1<<(j+m); A[j+m]|=1<<i;
 }
 const list=[];
 function rec(P,x){list.push(x);while(P){let b=P&-P;P^=b;rec(P&~A[31-Math.clz32(b)],x|b);}}
 rec(2**(2*m)-1,0);
 const pop=x=>{let y=0;while(x){x&=x-1;y++;}return y;}, k=Math.ceil(m/2),ell=Math.ceil((p+1)/2), mask=(1<<m)-1;
 const ranks=Array(2*m+1).fill(0),anti=[];
 for(let x of list){
  const u=pop(x&mask),v=pop(x>>>m);ranks[u+v]++;
  if((!u||!v)?u+v===k:Math.min(u,v)===1&&Math.max(u,v)===ell)anti.push(x);
 }
 for(let i=0;i<anti.length;i++)for(let j=0;j<i;j++){
  const x=anti[i],y=anti[j];if((x&y)===x||(x&y)===y)throw Error('witness is not an antichain');
 }
 return {q:p,order:2*m,largestLayer:Math.max(...ranks),witness:anti.length,independentSets:list.length,ranks:ranks.filter(x=>x>0)};
}
const r=[qplane(2),qplane(3)];
if(r[0].largestLayer!==112||r[0].witness!==112||r[1].largestLayer!==3432||r[1].witness!==3588)throw Error('wrong control');
console.log(JSON.stringify(r,null,2));
