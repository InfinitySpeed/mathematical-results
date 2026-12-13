console.log(JSON.stringify((()=>{
function pm(k){
 const ne=Array.from({length:k},(_,i)=>i), out=[];
 function gen(L,p){
   if(!L.length){out.push(p);return;}
   const [i,...rest]=L;
   gen(rest,p);
   for(const j of rest)gen(rest.filter(k=>k!==j),p|(1<<(i*k+j)));
 }
 gen(ne,0);return out;
}
function port(k){
 const m=pm(k),counts={},N=3**k; let ok=0;
 for(const x of m)for(const y of m)for(let t=0;t<N;t++){
  let a=[],s=t; for(let i=0;i<k;i++){a.push(s%3);s=Math.floor(s/3);}
  let good=true;
  for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)
     if(a[i]+a[j]!==1+((x>>(i*k+j))&1)+((y>>(i*k+j))&1))good=false;
  if(good){ok++; const z=a.sort().join(",");counts[z]=(counts[z]||0)+1;}
 }
 return {k,matchings:m.length,tested:m.length*m.length*N,ok,counts};
}
function allgraphs(n){
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 const A=new Int32Array(n);let good=0,maxT=0;
 for(let s=0;s<(1<<E.length);s++){
   A.fill(0);for(let n=s;n;n&=n-1){const[j,k]=E[31-Math.clz32(n&-n)];A[j]|=1<<k;A[k]|=1<<j;}
   let bad=false;for(let i=0;i<n&&!bad;i++)for(let j=i+1;j<n;j++){
     let c=A[i]&A[j];if(c&(c-1)){bad=true;break;}
   }
   if(bad)continue;
   good++;
   const p=Array.from({length:n},(_,i)=>i), root=i=>p[i]===i?i:root(p[i]),T=new Set();
   let triangles=0;
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A[i]>>j&1)for(let k=j+1;k<n;k++)if((A[i]&A[j])>>k&1){
     let a=root(i),b=root(j),c=root(k);if(a===b||a===c||b===c)throw Error('triangle-incidence cycle: '+s);
     p[a]=p[b]=c;triangles++;T.add(i*n+j);T.add(i*n+k);T.add(j*n+k);
   }
   maxT=Math.max(maxT,triangles);let M=new Set();
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A[i]>>j&1){
      let a=root(i),b=root(j);
      if(a===b){if(!T.has(i*n+j))throw Error('noninduced cluster: '+s);}
      else{let z=Math.min(a,b)*n+Math.max(a,b);if(M.has(z))throw Error('parallel quotient: '+s);M.add(z);}
   }
 }
 return {n,tested:1<<E.length,c4Free:good,maxT};
}
function dist(ell){let good=[];for(let d=0;d<=2*ell&&ell+2*d<=41;d++){
 let bad=[4,8,16,32].some(k=>ell+d<=k&&k<=ell+2*d);
 if(ell===3&&d===0)bad=true;if(!bad)good.push(d);
}return {ell,good};}
return {port:[2,3,4,5].map(port), graph:[6,7].map(allgraphs),ranges:[3,4,8,16,32].map(dist)};

})(),null,2));
