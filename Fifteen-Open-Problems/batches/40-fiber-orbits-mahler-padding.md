# Finite fiber envelopes, abelian orbit isomorphism, and stronger Mahler pruning

## #1: when the two-query extremizer extends, and where it fails

In the finite uniform-input model, probabilities of the image fibers are p_1,…,p_k; the collision rate is C=Σp_i². The miss probability after q independent candidate draws is M_q=Σ p_i(1−p_i)^q. Define a=(1+√((k−1)(kC−1)))/k and b=(1−a)/(k−1). By Cauchy, every p_i≤a. If q≥3 and a≤3/(q+1), the exact maximum of M_q is a(1−a)^q+(k−1)b(1−b)^q. Indeed h(x)=x(1−x)^q has h'''(x)=q(q−1)(1−x)^(q−3)(3−(q+1)x)≥0 on [0,a]; its degree-two Hermite interpolant that is tangent at b and agrees at a is a pointwise upper bound because the signed remainder has sign (x−a)(x−b)^2≤0. Summing that quadratic uses only k, 1, and C, and the profile (a,b,…,b) attains it. At a=b all profiles are uniform. The scope is finite probability and does not address hardness/existence of one-way functions.

The unconditional extension is false: with N=12, fiber profiles (5,5,2) and (6,3,3) have the same k and squared sum 54. At q=9 the first has miss numerator 2,403,536,070 versus 2,384,989,110 for the second, over the same denominator 61,917,364,224; the second is the one-large profile. The exact integer scan compares 1,363 profiles to their feasible one-large control, with 5,685 control comparisons inside the proven condition and no failure there. This is not a minimality assertion beyond the scanned corpus. Complexity comparison: [Liu–Pass](https://arxiv.org/abs/2009.11514).

```js
function qTest311(){
 function comp(n,m,max,p,fn){if(m===1){if(n>0&&n<=max)fn([...p,n]);return;}for(let x=Math.min(max,n-m+1);x>=Math.ceil(n/m);x--)comp(n-x,m-1,x,[...p,x],fn);}
 const val=(P,N,q)=>P.reduce((s,p)=>s+BigInt(p)*(BigInt(N-p)**BigInt(q)),0n);
 const out=[];let checked=0,inRange=0,firstBy={};
 for(let N=3;N<=33;N++)for(let k=3;k<=Math.min(10,N);k++){
  const profile={};for(let b=1;(k-1)*b<N;b++){let a=N-(k-1)*b;if(a<b)break;profile[a*a+(k-1)*b*b]=[a,...Array(k-1).fill(b)];}
  comp(N,k,N,[],A=>{const P=profile[A.reduce((s,p)=>s+p*p,0)];if(!P)return;checked++;
   for(let q=3;q<=14;q++){
    if(P[0]*(q+1)<=3*N)inRange++;
    if(P[0]*(q+1)<=3*N&&val(A,N,q)>val(P,N,q))throw Error('failure in proved region');
    if(val(A,N,q)>val(P,N,q)&&!(q in firstBy))firstBy[q]={N,A,P,numA:val(A,N,q).toString(),numP:val(P,N,q).toString(),den:(BigInt(N)**BigInt(q+1)).toString()};
   }
  });
 }
 return {checked,inRange,firstBy};
}
console.log(qTest311());
```

## #4: elementary-abelian cell symmetry with unbounded rank

Consider a coloured graph isomorphism instance in which one is given an internal isomorphism for each corresponding colour cell and an explicit set of commuting involutions generating the full automorphism group of each source cell. Internal matches are then an affine copy of the action of F₂^r, where r is the total number of supplied generators and can grow with graph size. They must transport one binary pattern of between-cell adjacencies to the other. The transporter for this situation is computable in polynomial time in the explicit instance, with no enumeration of 2^r internal matches.

On each orbit O of the action on vertex pairs, run BFS in the generator-labelled Schreier graph and record a representative vector a(u) taking a root to u. Because the group is abelian, the stabilizer K of one orbit point fixes every point in O, so the induced action is regular as a quotient. The Schreier differences a(u)+e_j+a(g_j u) span K: summing them along any edge word returning to the root cancels all a(u) terms and recovers its generator vector, and each individual difference lies in K. Test each of the |O| distinct shifts against the two binary strings on the orbit. If none works reject. Otherwise the allowed translates are one coset of a subgroup (if a single transport exists, compose that transport with the pattern stabilizers). Specifically one working representative plus the span of K and the differences of working representatives is the preimage in F₂^r. Compute linear equations from the coset's orthogonal complement and intersect them for all orbits by elimination. At most O(n²) orbit points over all adjacency pair orbits. This is a restricted permutation-group transporter argument, not a general graph-isomorphism bound, and it relies on the internal generators being supplied or found separately. See [Luks](https://www.sciencedirect.com/science/article/pii/0022000082900095) for the broader color-automorphism framework and [Babai](https://arxiv.org/abs/1512.03547) for the general problem. This is a direct elementary-abelian specialization, not a priority claim.

Exact replay on 2,000 generated action systems: 10,099 orbits, 124,264 translation checks, 1,607 satisfiable, zero discrepancies versus exhaustive generator assignments.

```js
function orbitGI311(){
 const parity=x=>{let b=0;while(x){x&=x-1;b^=1}return b;};
 const pivot=x=>31-Math.clz32(x), insert=(B,x)=>{while(x){let k=pivot(x);if(B[k])x^=B[k];else{B[k]=x;return;}}};
 const orth=(B,r)=>{const a=[];for(let i=0;i<r;i++)if(!B[i]){let z=1<<i;for(let j=0;j<r;j++)if(B[j]&&parity(z&B[j]))z^=1<<j;a.push(z);}return a;};
 let seed=3819;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
 const out={runs:0,orbits:0,translationTests:0,sat:0,wrong:0};
 for(let trial=0;trial<2000;trial++){
 const r=6+rand(4),rows=3+rand(5),h=rand(1<<r),e=[],test=[];
 let feasible=true;
 for(let row=0;row<rows;row++){
  const d=1+rand(5),m=1<<d,X=Array.from({length:m},()=>rand(2)),G=Array.from({length:r},()=>rand(m));
  for(let j=0;j<d;j++)G[j]=1<<j;
  const trans=a=>G.reduce((x,k,i)=>x^((a>>i&1)?k:0),0),q=trans(h), Y=X.map((k,i)=>X[i^q]);
  if(trial%3===0&&rand(6)===0)Y[rand(m)]^=1;
  test.push(a=>X.every((x,j)=>x===Y[j^trans(a)]));
  const A=Array(m).fill(-1),K=Array(r).fill(0);A[0]=0;
  let queue=[0];for(let j=0;j<queue.length;j++){let i=queue[j];for(let k=0;k<r;k++){
   let x=i^G[k],t=A[i]^1<<k;if(A[x]<0){A[x]=t;queue.push(x);}else insert(K,t^A[x]);
  }}
  let H=[];for(let a of A){out.translationTests++;let z=trans(a);if(X.every((x,j)=>x===Y[j^z]))H.push(a);}
  if(!H.length)feasible=false;else{
   const a=H[0];for(let x of H)insert(K,x^a);
   for(let v of orth(K,r))e.push([v,parity(v&a)]);
  }
  out.orbits++;
 }
 if(feasible){
  const B=Array(r).fill(null);for(let [z,v] of e){while(z){let k=pivot(z);if(B[k]){z^=B[k][0];v^=B[k][1];}else{B[k]=[z,v];break;}}if(!z&&v){feasible=false;break;}}
 }
 let brute=false;for(let a=0;a<1<<r;a++)if(test.every(f=>f(a))){brute=true;break;}
 out.runs++;out.sat+=feasible;out.wrong+=feasible!==brute;
 }
 return out;
}
console.log(orbitGI311());
```

## #15: weighted diagonal certificate for reciprocal Mahler search

Start from the [17,973](24-lehmer-phase-moment-psd.md) and [15,751](28-fifty-hypotheses.md) degree-12 disk-check baselines. Let E be a symmetric moment error and B a symmetric nonnegative entrywise absolute envelope (for the full Toeplitz matrix or an individual reflected block). For v>0 put D_ii≥(Bv)_i/v_i, rounded up in the exact integer scaling. Then D−E is PSD: by congruence with diag(v) it is symmetric diagonally dominant with nonnegative diagonal, using the envelope also on the diagonal. Thus moment +D is necessary for positive semidefiniteness, and one rational unit on each diagonal allows strict Bareiss checks. Carry both weighted and unweighted reflected tests and both the weighted diagonal and uniform full-matrix padding tests; their intersection is sound even though they are not nested.

The exact replay gives **15,105 disk checks**, versus 15,751 immediately before this pass (−4.10%) and 17,973 at the earlier baseline (−15.96%). Disk survivors 1,333→1,319, with the same 1,001 cyclotomic products. Passing more PSD screens may increase elapsed time, which is not claimed to improve. No change to a mathematical Mahler lower bound; [Mossinghoff–Rhin–Wu](https://www.tandfonline.com/doi/abs/10.1080/10586458.2008.10128872) already resolved even degrees up to 54.

```js

const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a;};
const abs=a=>a<0n?-a:a;
const pow=(x,n)=>x**BigInt(n);
function unit(q){while(q.length>1){let n=q.length-1, a=q[0],z=q[n];if(abs(a)>=abs(z))return false;
 const b=[];let d=0n;for(let i=1;i<=n;i++){const y=z*q[i]-a*q[n-i];b.push(y);d=gcd(d,y);}
 if(d>1n)for(let i=0;i<b.length;i++)b[i]/=d;q=b;
 }return true;}
function radius(p,a,b){const n=p.length-1;return unit(p.map((x,j)=>x*pow(a,j)*pow(b,n-j)));}
function choose(n,k){let r=1;for(let j=1;j<=k;j++)r=r*(n-j+1)/j;return Math.round(r);}
function expf(g){const m=g.length-1,p=Array(2*m+1).fill(0n);for(let k=0;k<=m;k++)for(let j=0;j<=k;j++)p[m+2*j-k]+=BigInt(g[k]*choose(k,j));return p;}
function rootsPowers(f,len){const n=f.length-1,p=[BigInt(n)];for(let j=1;j<=len;j++){let v=0n;for(let k=1;k<=Math.min(n,j-1);k++)v+=f[n-k]*p[j-k];if(j<=n)v+=BigInt(j)*f[n-j];p.push(-v);}return p;}
function wedgePoly(f,k){const n=f.length-1,d=choose(n,k),p=rootsPowers(f,d*k),t=[0n];for(let r=1;r<=d;r++){const e=[1n];for(let j=1;j<=k;j++){let z=0n;for(let l=1;l<=j;l++)z+=(l%2?1n:-1n)*e[j-l]*p[r*l];if(z%BigInt(j))throw Error('Newton division');e.push(z/BigInt(j));}t.push(e[k]);}
 const c=[1n];for(let j=1;j<=d;j++){let u=0n;for(let l=1;l<=j;l++)u+=c[j-l]*t[l];if(u%BigInt(j))throw Error('wedge division');c.push(-u/BigInt(j));}return c.reverse();}
function rem(a,b){const r=a.slice(),d=b.length-1;for(let i=r.length-1;i>=d;i--){const c=r[i];for(let j=0;j<=d;j++)r[i+j-d]-=c*b[j];}return r.slice(0,d);}
function hasDiv(a,b){return rem(a,b).every(x=>x===0n);}
function div(a,b){const r=a.slice(),d=b.length-1,q=Array(a.length-d).fill(0n);for(let i=r.length-1;i>=d;i--){const c=r[i];q[i-d]=c;for(let j=0;j<=d;j++)r[i+j-d]-=c*b[j];}return q;}
const cyclo=[];for(let n=1;n<=60;n++){let p=Array(n+1).fill(0n);p[0]=-1n;p[n]=1n;for(let d=1;d<n;d++)if(n%d===0)p=div(p,cyclo[d-1]);cyclo.push(p);}
function cyclotomicProduct(f){let a=f;const fs=[];for(let i=0;i<cyclo.length;i++){const b=cyclo[i];while(a.length>=b.length&&hasDiv(a,b)){fs.push(i+1);a=div(a,b);}}return {ok:a.length===1,fs};}

function compare(m,gram,mode){
 const g=[1],s=[m],t=[2*m],st=[[]],passes=Array(m).fill(0);
 let tested=0,ws=0,cy=0;
 const den=30n**BigInt(m),err=[0n];
 for(let k=1;k<=m;k++){const h=BigInt(k);err.push((36n**h+25n**h-2n*30n**h)*30n**BigInt(m-k));}
 for(let k=1;k<=m;k++){
  const out=new Map(),v=Array(k+1).fill(0);v[0]=1;
  function go(j){if(j===k){for(const end of [-1,1]){
   v[k]=end;const a=[];for(let l=1;l<=k;l++){let x=0;for(let i=0;i+l<=k;i++)x+=v[i]*v[i+l];a.push(x);}
   const q=v.reduce((S,x)=>S+x*x,0),key=a.join(',');if(!out.has(key)||out.get(key).q>q)out.set(key,{a,q});}return;}
   for(const x of [-1,0,1]){v[j]=x;go(j+1);}
  }if(gram)go(1);
  st.push([...out.values()].map(({a,q})=>({a,K:m*q+Number(a.reduce((z,x,j)=>z+BigInt(Math.abs(x))*err[j+1],0n)/den)})));
 }
 function dfs(k){
   if(k===m+1){const tf=g.slice().reverse(),f=expf(tf);tested++;if(radius(f,6n,5n)){ws++;if(cyclotomicProduct(f).ok)cy++;}return;}
   const max=Number(BigInt(choose(m,k))*pow(61n,k)/pow(30n,k));
   const common=g.slice(1).reduce((u,c,i)=>u+c*s[k-1-i],0);
   let shift=-common;for(let j=1;2*j<=k;j++)shift-=choose(k,j)*(2*j===k?m:t[k-2*j]);
   const cap=2*m+Number(err[k]/den);
   for(let a=Math.max(-max,Math.ceil((shift-cap)/k));a<=Math.min(max,Math.floor((shift+cap)/k));a++){
     s[k]=-k*a-common;if(k===2&&(s[k]*900>3721*m||(s[k]*m-g[1]*g[1])*900 < -121*(mode===4?m:m*m)))continue;
     t[k]=shift-k*a;
     
     if(st[k].some(({a,K})=>a.reduce((z,x,i)=>z+x*t[i+1],K)<0))continue;

     let ok=true;const dim=k+1,scale=den;
     const check=B=>{let prev=1n;for(let i=0;i<B.length;i++){B[i][i]++;}
       for(let i=0;i<B.length;i++){const p=B[i][i];if(p<=0n)return false;
       for(let j=i+1;j<B.length;j++)for(let l=i+1;l<B.length;l++)B[j][l]=(p*B[j][l]-B[j][i]*B[i][l])/prev;prev=p;}return true;};
     if(mode===8){
       // Reflection-invariant Toeplitz matrix: unnormalized ± reflection basis.
       for(const sig of [-1,1]){
        const rows=[];
        for(let i=0;i<dim;i++){let j=dim-1-i;if(i<j)rows.push([[i,1],[j,sig]]);else if(i===j&&sig===1)rows.push([[i,1]]);}
        const B=rows.map(a=>rows.map(b=>a.reduce((s,[i,u])=>s+b.reduce((z,[j,v])=>z+BigInt(u*v*t[Math.abs(i-j)])*scale,0n),0n)));
        let pads=[];
        for(let a of rows){let p=0n;for(let b of rows){let cs=Array(dim).fill(0);
          for(let [i,u] of a)for(let [j,v] of b)cs[Math.abs(i-j)]+=u*v;
          for(let r=1;r<dim;r++)p+=BigInt(Math.abs(cs[r]))*err[r];}
          pads.push(p);}
        {
 let env=rows.map(a=>rows.map(b=>{let cs=Array(dim).fill(0);
    for(let [i,u] of a)for(let [j,v] of b)cs[Math.abs(i-j)]+=u*v;
    return cs.reduce((sum,c,r)=>sum+BigInt(Math.abs(c))*err[r],0n);}));
 let Hv=rows.map(()=>1n);for(let z=0;z<3;z++)Hv=Hv.map((h,i)=>h+Hv.reduce((sum,v,j)=>sum+v*env[i][j],0n));
 let p=Hv.map((h,i)=>(Hv.reduce((sum,v,j)=>sum+v*env[i][j],0n)+h-1n)/h);
 const C=B.map((row,i)=>row.map((v,j)=>v+(i===j?p[i]:0n)));
 if(!check(C)){ok=false;break;}
 } for(let i=0;i<rows.length;i++)B[i][i]+=pads[i];
        if(!check(B)){ok=false;break;}
       }
     }
     if(ok&&mode===8){
       const errRow=Array.from({length:dim},(_,i)=>err.slice(0,dim).reduce((s,_,j)=>s+err[Math.abs(i-j)],0n));
       let H=Array(dim).fill(1n);for(let z=0;z<3;z++)H=H.map((h,i)=>H.reduce((s,v,j)=>s+v*err[Math.abs(i-j)],0n));
const pad=H.map((h,i)=>(H.reduce((s,v,j)=>s+v*err[Math.abs(i-j)],0n)+h-1n)/h);
const pd=pad.reduce((a,b)=>a>b?a:b,0n);
const make=d=>Array.from({length:dim},(_,i)=>Array.from({length:dim},(_,j)=>BigInt(t[Math.abs(i-j)])*scale+(i===j?d[i]:0n)));
ok=check(make(pad))&&check(make(pad.map(()=>pd)));
     }
     if(mode!==8){
       const row=Array(dim).fill(0n).map((_,i)=>Array(dim).fill(0n).reduce((s,_,j)=>s+err[Math.abs(i-j)],0n));
       let H=Array(dim).fill(1n);
       if(mode===2){for(let z=0;z<3;z++)H=H.map((h,i)=>H.reduce((s,v,j)=>s+v*err[Math.abs(i-j)],0n));}
       const pad=H.map((h,i)=>mode===2?(H.reduce((s,v,j)=>s+v*err[Math.abs(i-j)],0n)+h-1n)/h:row[i]).reduce((a,b)=>a>b?a:b,0n);
       const B=Array.from({length:dim},(_,i)=>Array.from({length:dim},(_,j)=>BigInt(t[Math.abs(i-j)])*scale+(i===j?(mode===1?row[i]:pad):0n)));
       ok=check(B);
     }
     if(!ok)continue;
     passes[k-1]++;g.push(a);dfs(k+1);g.pop();
   }
 }
 dfs(1);return {m,gram,passes,tested,ws,cy};
}

console.log(compare(6,true,8));
```
