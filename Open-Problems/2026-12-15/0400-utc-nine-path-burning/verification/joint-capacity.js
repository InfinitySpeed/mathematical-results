
function pairObstruction(n,m,L,H){
  const F=t=>t*(2*m-t);
  const a=[];
  for(let t=1;t<=m;t++){
    let lo=t<=2?1:F(t-2)+2;lo=Math.max(lo,L);lo+=((lo^t)&1);
    let hi=Math.min(F(t),H);hi-=((hi^t)&1);
    if(lo<=hi)a.push({t,lo,hi});
  }
  let D=Array.from({length:n+1},()=>Array.from({length:m+1},()=>0n));
  D[0][0]=1n;
  const full=(1n<<BigInt(m*m+1))-1n;
  for(let z=0;z<n;z++)for(let s=0;s<m;s++)if(D[z][s]){
   for(const {t,lo,hi} of a)if(t+s<=m){
    // Bit shifts encode addition of a valid path length. Bin order deliberately unrestricted.
    for(let x=lo;x<=hi;x+=2)D[z+1][s+t]|=(D[z][s]<<BigInt(x))&full;
   }
  }
  for(let h=2;h<n;h++)for(let c=2;c<m;c++)if(D[h][c]&&D[n-h][m-c]){
   for(let x=F(c)+1+(c%2===0?1:0);x<m*m;x+=1){
    if(((D[h][c]>>BigInt(x))&1n)&&((D[n-h][m-c]>>BigInt(m*m-x))&1n)){
      function witness(h,k,y){if(h===0)return [];for(const {t,lo,hi} of a)if(k>=t){
       for(let s=lo;s<=hi&&s<=y;s+=2)if((D[h-1][k-t]>>BigInt(y-s))&1n){return [s,...witness(h-1,k-t,y-s)];}
      }throw Error('missing');}
      return {m,n,L,H,h,c,F:F(c),x,left:witness(h,c,x),right:witness(n-h,m-c,m*m-x)};
    }
   }
  }
  return null;
}
for(const [n,L] of [[8,56],[9,68],[10,78]]){
 const lo=Math.ceil(Math.sqrt(n*L)),hi=3*n+9;
 for(let m=lo;m<=hi;m++)if(pairObstruction(n,m,L,m*m)!==null)throw Error('found a stronger obstruction');
 console.log(n,L,lo,hi,'no union upper-capacity obstruction at exact minimum counts');
}
