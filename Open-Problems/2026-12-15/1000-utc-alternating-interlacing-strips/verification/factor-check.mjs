
const B0=(a,b)=>a||b;
function K(h,e){const R=[];for(let a=0;a<1<<h;a++){
 const row=[];for(let b=0;b<1<<e;b++){
  if(!((a&1)||(b&1)))continue;let ok=true;
  for(let i=0;i<h-1;i++)if((a>>i&1)!=(a>>(i+1)&1)&&(a>>i&1)!=(b>>i&1)){ok=false;break;}
  if(ok)row.push([b,1n]);
 }R.push(row);
 }return R;
}
function mul(M,v){return M.map(row=>row.reduce((z,[j,x])=>z+x*v[j],0n));}
function compressed(k){
 const N=1<<k,M=[];for(let a=0;a<N;a++){
 const row=[];for(let b=0;b<N;b++){
  let ok=true;for(let j=0;j<k-1;j++)if((a>>j&1)!=(a>>(j+1)&1)&&(a>>j&1)!=(b>>j&1)){ok=false;break;}
  if(ok)row.push([b,BigInt(((a>>(k-1))===(b>>(k-1))?2:1)*((a&1)&&!(b&1)?2:1))]);
 }M.push(row);}
 return M;
}
function gateProduct(k,a,b){
 if(k===1)return BigInt((a===b?2:1)*(a===1&&b===0?2:1));
 let x=a,z=1n;
 for(let j=0;j<k;j++){
  const u=x>>j&1,v=b>>j&1;
  if(j===k-1)z*=BigInt(u===v?2:1);
  else if(u!==v){if(u!==(x>>(j+1)&1))return 0n;if(j===0&&u===1)z*=2n;}
  x=(x&~(1<<j))|(v<<j);
 }return z;
}
function confirm(h){
 let v=[1n,1n];for(let j=2;j<h;j++)v=mul(K(j,j-1),v);
 const vH=mul(K(h,h-1),v),full=K(h,h),p=K(h,h-1),B=compressed(h-2);
 const a=Array(1<<(h-2)).fill(0n);
 for(const row of p)for(const [j,z] of row)if((j>>1&1)===0||(j&1))a[j>>1]+=z;
 let x=Array.from({length:1<<(h-2)},(_,i)=>v[2*i+1]);
 let exact=vH,first=[];
 for(let n=h;n<h+33;n++){
  let s=exact.reduce((x,y)=>x+y,0n);
  let t=x.reduce((s,u,i)=>s+u*a[i],0n);
  if(s!==t)throw Error('index-mismatch '+h+' '+n);
  if(first.length<4)first.push(String(s));
  exact=mul(full,exact);x=mul(B,x);
 }
 const N=1<<(h-2);
 for(let a=0;a<N;a++){const mb=new Map(B[a]);for(let b=0;b<N;b++)if((mb.get(b)??0n)!==gateProduct(h-2,a,b))throw Error('gate mismatch');}
 return {h,N,first};
}

function attenuation(h,d,L){
 const M=compressed(h-2),N=M.length,g=N-1;
 const C=M.map((row,a)=>row.map(([k,w])=>{
  const b=k^g;if(!(a&1)&&(b&1))return null;
  let v=w/((a&1)&&!(k&1)?2n:1n)*((a&1)&&!(b&1)?2n:1n);
  return [b,v];
 }).filter(Boolean));
 function prod(A,B){return A.map(row=>{
  const c=Array(N).fill(0n);
  for(const [j,w] of row)for(let k=0;k<N;k++)if(B[j][k])c[k]+=w*B[j][k];
  return c;
 });}
 let P=Array.from({length:N},(_,j)=>Array.from({length:N},(_,k)=>j===k?1n:0n));
 for(let q=0;q<L;q++)P=prod(M,P);
 let left=prod(C,P),right=prod(M,P);
 for(let i=0;i<d;i++){left=prod(M,left);right=prod(M,right);}
 let worst=0,bad=0;
 for(let a=0;a<N;a++)for(let b=0;b<N;b++){
  if(right[a][b]===0n){if(left[a][b])bad++;continue;}
  const w=(10000n*left[a][b]+right[a][b]-1n)/right[a][b];
  worst=Math.max(worst,Number(w));
 }
 return {h,d,L,worst,bad};
}

console.log(JSON.stringify(Array.from({length:8},(_,i)=>confirm(i+3))));
const d=[[3,1],[4,2],[5,3],[6,5],[7,6],[8,7],[9,9]].map(([h,d])=>attenuation(h,d,32));
if(d.some(x=>x.bad||x.worst>=10000))throw Error('spaced-defect control');
console.log(JSON.stringify(d));
