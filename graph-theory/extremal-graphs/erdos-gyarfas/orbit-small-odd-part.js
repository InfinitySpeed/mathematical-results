function partitions(n,max=n){if(!n)return [[]];return [1,2,4,8].filter(x=>x<=n&&x<=max).flatMap(x=>partitions(n-x,x).map(t=>[x,...t]));}
function oddPart(s){
 let list=[],tot=0,passed=0;
 for(let W of partitions(s)){let k=W.length,E=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)E.push([i,j]);let c=0;
  outer:for(let m=0;m<2**E.length;m++){tot++;let A=Array(k).fill(0),d=Array(k).fill(0);for(let t=0;t<E.length;t++)if(m>>t&1){let [i,j]=E[t];A[i]|=1<<j;A[j]|=1<<i;d[i]+=Math.max(1,W[j]/W[i]);d[j]+=Math.max(1,W[i]/W[j]);}
  if(W.some((w,i)=>W.filter((v,j)=>2*v===w&&(A[i]>>j&1)).length>=2))continue; let D=Math.max(3,...d);if(d.some(z=>z<D-1))continue;
  // All vertices must meet common degree D or, if all d equal, may add rungs redundantly. Only test minimal marks.
  let R=d.map(z=>z<D);for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){let v=A[i]&A[j];if(v&&(v&(v-1)))continue outer;}
  // Any pair of equal-size marked vertices joined by an equal-size odd path of length 1 or 3 is forbidden.
  for(let i=0;i<k;i++)if(R[i])for(let j=i+1;j<k;j++)if(R[j]&&W[i]===W[j]){if(A[i]>>j&1)continue outer;for(let a=0;a<k;a++)if(W[a]===W[i]&&a!==j&&(A[i]>>a&1))for(let b=0;b<k;b++)if(W[b]===W[i]&&b!==i&&(A[a]>>b&1)&&(A[b]>>j&1))continue outer;}
  c++;if(c<=2)list.push({W,D,m,R,d,A});
  }passed+=c;
 }return {s,tot,passed,list};
}
console.log(JSON.stringify([1,3,5,7].map(oddPart)));
