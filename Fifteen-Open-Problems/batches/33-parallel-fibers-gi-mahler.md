# Follow-up on finite fibers, coloured isomorphism, and Mahler screening

## One-way functions: exact finite two-query envelope, not asymptotic hardness

For a uniform finite-map model with k≥2 image values, let p_i be their probabilities, C=Σ p_i² and S₂ the chance that at least one of two independent uniform candidate inputs matches the fiber of an independent uniform input. Earlier S₂≤2C−C² was sharp at uniform fibers. The lower envelope is also exact for each real probability profile: set a=(1+√((k−1)(kC−1)))/k and b=(1−a)/(k−1). Then
[
  S₂ ge 2C - a^3-(k-1)b^3.
]
For a largest frequency p, C≥p²+(1−p)²/(k−1), hence every p_i≤a. Pointwise (p_i−a)(p_i−b)²≤0 upper-bounds p_i³ by a quadratic in p_i; summing uses only k, Σp_i, and C. The profile (a,b,…,b) saturates it. If a and b are rational it is attained by a uniform finite domain of appropriate size; for given discrete N it need not be attained at that N. For C<1 the extremal frequencies are positive except for the uniform endpoint which is positive as well; C=1 is a limit if all k must have positive mass. This is purely a finite extremal statement and does not create an inverter or prove existence/nonexistence of one-way functions. Asymptotic comparison: [Liu–Pass](https://arxiv.org/abs/2009.11514).

## Graph isomorphism: every cell is a path, arbitrary intercell interaction graph

Suppose fixed named colour classes correspond and induce paths, of possibly different lengths across classes. Reject mismatching lengths, and fix canonical orientations of each path in the two instances. A colour-preserving isomorphism is picked using one reversal bit per cell (a singleton simply has a redundant bit). For each pair of cells, the block-preserving row and column transformations form C₂×C₂ acting on the rectangular 0/1 adjacency block. Transformations mapping the source block to the target are either empty or a coset of the stabilizer, hence an affine subset of F₂². Encode that subset by the exact linear equations on the two reversal bits. This gives one global XOR system, with a polynomial-time exact solver and no restriction on the intercell interaction graph. More generally, the same method applies whenever the internal isomorphism set for each cell is an explicitly computed coset of an order-at-most-two automorphism group. It does not settle general GI or improve a general worst-case bound. [Babai](https://arxiv.org/abs/1512.03547) is the general comparison.

Exact independent check on 1,500 seeded 8-cell instances: 21,004 pair relations (0 of size 3), 14,277 nontrivial two-variable constraints, 1,002 satisfiable, 0 mismatches against exhaustive search over reversal vectors. Empty relations can reject whole instances.

```js
function giPath(){
let seed=9;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
const number=(x)=>x.toString(2).replaceAll("0","").length;
const N=8;let stats={cases:0,links:0,three:0,wrong:0,feasible:0,parity:0};
for(let t=0;t<1500;t++){
 let s=Array.from({length:N},()=>3+rnd(4)), latent=s.map(()=>rnd(2)), es=[];
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(rnd(2)){
  const a=s[i],b=s[j];const A=Array.from({length:a},()=>Array.from({length:b},()=>rnd(2)));
  if(t%5===0)for(let x=0;x<a;x++)for(let y=0;y<b;y++)if(x*b+y>(a-1-x)*b+(b-1-y))A[x][y]=A[a-1-x][b-1-y];
  const B=A.map((r,x)=>r.map((v,y)=>A[latent[i]?a-1-x:x][latent[j]?b-1-y:y]));
  if(t%3===0&&rnd(3)===0)B[rnd(a)][rnd(b)]^=1;
  let m=0;for(let u=0;u<2;u++)for(let v=0;v<2;v++)if(A.every((L,x)=>L.every((w,y)=>w===B[u?a-1-x:x][v?b-1-y:y])))m|=1<<(u+2*v);
  es.push([i,j,m]);stats.links++;if(number(m)===3)stats.three++;
 }
 stats.cases++;
 let brute=false;
 for(let h=0;h<1<<N;h++)if(es.every(([i,j,m])=>m>>( (h>>i&1)+2*(h>>j&1) )&1)){brute=true;break;}
 let eqs=[],ok=true;
 for(let [i,j,m] of es){
  if(!m){ok=false;break;}let D=[0,1,2,3].filter(o=>m>>o&1);
  for(let k=1;k<4;k++){
   let c=number(k&D[0])&1;
   if(D.every(o=>(number(k&o)&1)===c)){eqs.push([(k&1?1<<i:0)|(k&2?1<<j:0),c]);if(k===3)stats.parity++;}
  }
 }
 if(ok){
 let p=Array(N).fill(null);for(let [z,v] of eqs){
  for(let k=N-1;k>=0;k--)if(z>>k&1){if(!p[k]){p[k]=[z,v];break;}z^=p[k][0];v^=p[k][1];}
  if(!z&&v){ok=false;break;}
 }}
 stats.feasible+=ok;stats.wrong+=ok!==brute;
}
return stats;
}
console.log(giPath());
```

## Lehmer: a negative combination test

The degree-12 reflection-block PSD filter produced 15,751 disk checks and 1,333 survivors, from the 17,973-check baseline. Adding the distinct row-specific full-matrix padding filter at each stage gave exactly the same per-depth counts [25,199,895,2821,7303,15751] and the same 1,333 survivors and 1,001 cyclotomic products. Thus this combination gives no measured gain on the tested corpus, despite both being valid in isolation. No new Mahler lower bound; published exact computations already extend through degree 54 ([Mossinghoff–Rhin–Wu](https://www.tandfonline.com/doi/abs/10.1080/10586458.2008.10128872)).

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
     if(mode===3||mode===5){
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
        for(let i=0;i<rows.length;i++)B[i][i]+=pads[i];
        if(!check(B)){ok=false;break;}
       }
     }
     if(ok&&mode===5){
       const errRow=Array.from({length:dim},(_,i)=>err.slice(0,dim).reduce((s,_,j)=>s+err[Math.abs(i-j)],0n));
       const B=Array.from({length:dim},(_,i)=>Array.from({length:dim},(_,j)=>BigInt(t[Math.abs(i-j)])*scale+(i===j?errRow[i]:0n)));ok=check(B);
     }
     if(mode!==3&&mode!==5){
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

console.log(compare(6,true,5));
```
