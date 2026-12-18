(A,B,p,N)=>{
const l=A.length,S=[...new Set(["",...A.split("").map((_,i)=>A.slice(0,i)),...B.split("").map((_,i)=>B.slice(0,i))])],T=S.map(s=>[0,1].map(j=>{let t=s+j;let h=t.endsWith(B)?1:t.endsWith(A)?-1:0;let idx=0;for(let k=1;k<S.length;k++)if(S[k].length>S[idx].length&&t.endsWith(S[k]))idx=k;return [idx,h];}));
const w=2*N+1;let v=new Float64Array(S.length*w);v[N]=1;let zz=[];
for(let n=1;n<=N;n++){let u=new Float64Array(v.length);for(let i=0;i<S.length;i++)for(let d=-n+1;d<n;d++){const x=v[i*w+N+d];if(x){let [a,b]=T[i][0],[c,e]=T[i][1];u[a*w+N+d+b]+=x*(1-p);u[c*w+N+d+e]+=x*p;}}v=u;
let q=0;for(let i=0;i<S.length;i++)for(let d=1;d<=n;d++)q+=u[i*w+N+d]-u[i*w+N-d];zz.push(q);}
return zz;
}