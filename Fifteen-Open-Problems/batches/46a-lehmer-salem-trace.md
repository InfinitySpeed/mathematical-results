# Lehmer-only 100-hypothesis round — H01–H20

The filters concern the Salem-shaped reciprocal degree-12 subclass (some individual rules additionally assume irreducible trace; the separate Sturm audit over all 974 endpoint survivors does not), with monic degree-6 trace Q and six distinct real roots r1,...,r6, five in (-2,2), one in (2,U), U=203/100. They are **not** necessary for arbitrary reciprocal polynomials accepted by disk-bound Schur, whose trace roots need not all be real. The separate supplement below is an exact general reciprocal Schur prefix test, not counted among the 20.
Mossinghoff–Rhin–Wu, *Minimal Mahler Measures*, Experimental Mathematics 17 (2008), https://doi.org/10.1080/10586458.2008.10128872 , already determines the least noncyclotomic primitive irreducible Mahler measure separately for each even degree through 54. This experiment neither improves their degree-12 result nor solves Lehmer. It uses just a small coefficient box, not a purported complete degree-12 enumeration.
Relation to Lehmer: Q_Leh(x)=x^5+x^4−5x^3−5x²+4x+3, from C5+C4−C2−C1−1 with C_k(z+z^−1)=z^k+z^−k. Q_Leh(2)=−1, and coefficient vector of 100^5 Q_Leh((203+y)/100) is (1432699343,4025729205,72929670,443290,1115,1), strictly positive. Thus its exterior trace root lies below U and no higher positive trace root bypasses U. For a Salem-shaped P with a single exterior magnitude α>1 chosen as positive outer root, M(P)=α, and map α↦α+1/α is strictly increasing on α>1.

## H01–H18: proved claims and exact screening rules
Let p_j=Σ_i r_i^j, p0=6, computed from Newton identities. All comparisons use exact integer arithmetic with rational denominators cleared.

H01. Endpoint signs Q(−2)>0, Q(2)<0, Q(U)>0 are necessary. Factor Q at these three points; numbers of greater roots are 6,1,0.
H02. In the irreducible sextic trace class integer roots −1,0,1 are forbidden, since an exact root would give a linear factor.
H03. First moment −7≤p1≤12. Before integrality, sum of five interior roots and one exterior gives p1>−8 and p1<10+U<13.
H04. Second moment 5≤p2≤24. The exterior root square gives p2>4, and the total p2<20+U²<25.
H05. Strict raw moment variance 6p2>p1² by Cauchy–Schwarz with distinct roots.
H06. Both translated polynomials Q(U+t) and Q(−2−t), with their positive leading coefficients, have every coefficient strictly positive: each factors into linear forms t+c with positive c, up to positive scale. No outside roots; this is only necessary without real-rootedness.
H07. Right-shift Descartes variation of Q(2+t) is exactly 1 under the assumed real-rootedness (one strictly positive, five strictly negative; Descartes is exact for all-real products with no zero root).
H08. Interior Möbius transform (t+1)^6 Q(2(t−1)/(t+1)) has exactly five coefficient sign changes. Its transformed roots are all real, five positive and one negative, and no zero/endpoints.
H09. Individual endpoint norm bound |Q(2)|≤(U−2)4^5, via five distances ≤4 and exterior distance ≤U−2.
H10. Joint endpoint bound |Q(2)Q(−2)|≤(U²−4)4^5, factor-wise product of the distances (4−r_i² inside; r6²−4 outside).
H11. Trace-refined endpoint norm |Q(2)|≤(U−2)((10−p1+U)/5)^5 via AM–GM on 2−r_i for the five inside. This is a genuine strengthening conditional on measured p1.
H12. Second-moment-refined joint norm |Q(2)Q(−2)|≤(U²−4)((20−p2+U²)/5)^5 via AM–GM on 4−r_i². Distinct from H11 and uses p2 instead of p1.
H13. Scalar interval localization Σ_i (r_i+2)(U−r_i)>0, as every root is strictly inside the full interval.
H14. Symmetric 3×3 Hankel matrix (p_(i+j))_{0≤i,j≤2} positive definite (Gram of distinct real root evaluation for 1,x,x²), hence determinant >0. This test extends H05 but does not itself certify reality.
H15. Weighted interval 2×2 Hankel localizing matrix with entries Σ_i (r_i+2)(U−r_i)r_i^(j+k), j,k∈{0,1}, positive definite; test both leading minors. This weighted quadratic form detects a separate failure beyond unweighted H14.
H16. Chebyshev trace moments of degrees 3,4,5 are jointly between −7 and 10+C_k(U). For interior r, C_k∈[−2,2]; for exterior r>2, C_k=α^k+α^−k strictly increasing and >2. Integrality yields lower bound −7. The three moments are grouped as one test, not extra hypotheses.
H17. An irreducible sextic is not divisible by x²−2, x²−3, x²+x−1 or x²−x−1 (the trace factors for roots of unity of orders 8,12,5,10). Use exact monic remainders. This is an irreducibility screen, not proof of irreducibility.
H18. Exact Sturm counts (5,1) in (−2,2) and (2,U) are equivalent to all six distinct real roots in the assumed distribution, provided boundary evaluations are nonzero and gcd(Q,Q′)=1. Positive-scaled integer pseudo-remainders implement Sturm signs; exact rational Euclidean division independently checks this enumeration. This test validates the shape, not irreducibility or a new Mahler record.

## H19–H20: refuted sufficiency shortcuts
H19. Endpoint signs, both Taylor positivity checks, and both Descartes variation counts do NOT force the shape. Ascending coefficients [-1,-4,-4,3,2,-3,1] pass every named condition but exact Sturm gives (1,1), not (5,1). Four nonreal roots are compatible with those elementary sign checks.
H20. Endpoint/Taylor checks plus the positive 3×3 Hankel determinant and positive 2×2 interval-localizing conditions likewise do NOT force the shape. Ascending coefficients [-1,-4,0,3,-1,-2,1] pass and have exact Sturm (1,1). These finite truncations are only necessary checks.

## Reproducible output
All 9^6=531,441 monic sextics of height ≤4 were enumerated. 974 pass H01. Using H02–H17 consecutively, survivor counts are 872,872,352,352,352,352,352,352,347,334,304,304,244,145,81,81. Exact Sturm rejects all 81 survivors. All 974 were independently retested with rational Euclidean Sturm, giving 806 with counts (1,1), 168 with (3,1), none with (5,1). Thus no admissible Salem shape (even reducible) in this particular box and U-window, not a larger exclusion. Many necessary filters make no strict improvement in this narrow box; this is recorded rather than counting them as wins.

## Supplemental general reciprocal improvement (not an extra hypothesis)
Same earlier degree-12 general reciprocal coefficient universe as parent-provided replay. Let q_j=f_j a^j b^(N−j) be the coefficients scaled for open disk test R=a/b (here 6/5). Each Schur step tests |q_0|<|q_N| and replaces q by r_(i−1)=q_N q_i−q_0 q_(N−i). By induction, endpoints after j reductions involve only the outer j+1 coefficients on both sides of the original q. Expanded from the monic trace polynomial, outer coefficients through distance k are already fully determined by its first k nonleading coefficients: a lower trace term starts further inward. Thus at trace depth k, run the first k+1 strict Schur endpoint checks; zero-filling unknown inner coefficients is harmless for these checks. Positive primitive normalization can depend on unknown middle entries, but only scales the whole current coefficient vector, and endpoint inequalities are homogeneous, so it cannot change their truth. A failed check rules out every completion within the strict disk. This applies to arbitrary reciprocal candidates and does not rely on the Salem filters above.
Replay: 14,857 complete Schur calls instead of 15,105 (−248, −1.64%), preserving 1,319 accepted and 1,001 cyclotomic products. Prefix rejection counts [0,0,0,14,170,0]. This is a certified reduction in complete Schur calls, not a claim of lower wall-time or general asymptotic speedup: extra prefix steps cost compute too. Baseline pruning, radius semantics, and candidate universe otherwise unchanged.

## Standalone JavaScript
Run the following sources independently; all exact controls use BigInt arithmetic except the audit's endpoint integer sign gate whose products are <2^53 on its fixed coefficient box.

```js
function lehmerTraceBox(){
 const U=203n,D=100n,n=6, degs=Array.from({length:7},(_,i)=>i), ab=x=>x<0n?-x:x;
 const C=degs.map(i=>Array.from({length:i+1},(_,j)=>{let b=1n;for(let a=1;a<=j;a++)b=b*BigInt(i+1-a)/BigInt(a);return b;}));
 const pow=(x,k)=>x**BigInt(k), signs=a=>a.filter(x=>x!==0n).map(x=>x>0n?1:-1),varia=a=>{let b=signs(a);return b.filter((v,i)=>i>0&&v!==b[i-1]).length;};
 const tr=(q,a,b)=>degs.map(j=>q.reduce((s,v,i)=>i<j?s:s+v*C[i][j]*pow(a,i-j)*pow(b,6-i),0n));
 const evalQ=(q,a,b=1n)=>q.reduce((s,v,i)=>s+v*pow(a,i)*pow(b,q.length-1-i),0n);
 const mobM=degs.map(i=>degs.map(j=>{let s=0n;for(let k=0;k<=i;k++)if(j-k>=0&&j-k<=6-i)s+=( (i-k)%2?-1n:1n)*C[i][k]*C[6-i][j-k]*pow(2n,i);return s;}));
 const mob=q=>degs.map(j=>q.reduce((s,v,i)=>s+v*mobM[i][j],0n));
 const mirror=q=>q.map((v,i)=>i%2?-v:v);
 const moms=q=>{const p=[6n];for(let k=1;k<=6;k++){let a=BigInt(k)*q[6-k];for(let j=1;j<k;j++)a+=q[6-j]*p[k-j];p[k]=-a;}return p;};
 const det3=(a,b,c,d,e)=>a*c*e+2n*b*c*d-a*d*d-b*b*e-c*c*c;
 const loc=(p,j)=>-D*p[j+2]+(U-2n*D)*p[j+1]+2n*U*p[j];
 const divQuad=(a,v)=>{let p=a.slice();for(let i=6;i>=2;i--){let c=p[i];p[i-1]-=c*v[1];p[i-2]-=c*v[0];}return p[0]===0n&&p[1]===0n;};
 const gcd=(a,b)=>{a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a;};
 function trim(a){while(a.length&&a.at(-1)===0n)a.pop();return a;}
 function rem(a,b){let r=a.slice(),c=b.at(-1),s=c<0n?-1n:1n;while(r.length>=b.length){let d=r.at(-1),k=r.length-b.length;r=r.map(z=>z*ab(c));for(let i=0;i<b.length;i++)r[k+i]-=s*d*b[i];trim(r);let g=r.reduce(gcd,0n);if(g>1n)r=r.map(x=>x/g);}return r.map(x=>-x);}
 function sturm(q){let a=[q,q.slice(1).map((v,i)=>v*BigInt(i+1))];while(a.at(-1).length>1){let r=rem(a.at(-2),a.at(-1));if(!r.length)return null;a.push(r);}const v=(x,d=1n)=>varia(a.map(xi=>evalQ(xi,x,d)));let l=v(-2n),m=v(2n),u=v(U,D);return {left:l-m,right:m-u};}
 const labels=["endpoint sign","integer roots","first moment","second moment","strict variance","outside Taylor positivity","right Descartes","middle Mobius","individual end norm","joint end norm","first moment end norm","second moment joint end norm","scalar interval localization","Hankel3","interval localizing2","Chebyshev moments","quadratic divisors"];
 const order=labels.map(_=>0), indiv=labels.map(_=>0), first=labels.map(_=>null), boxN=9**6, valid=[]; let baseline=0,sturmCalls=0,false19=null,false20=null;
 function num(q){return q.map(Number);}
 const Tup=[0n,U,U*U-2n*D*D,U**3n-3n*U*D*D,U**4n-4n*U*U*D*D+2n*D**4n,U**5n-5n*U**3n*D*D+5n*U*D**4n];
 for(let z=0;z<boxN;z++){
   let k=z,q=[];for(let i=0;i<6;i++){q.push(BigInt(k%9-4));k=k/9|0;}q.push(1n);
   const v2=evalQ(q,2n),vm=evalQ(q,-2n),vu=evalQ(q,U,D);
   if(!(v2<0n&&vm>0n&&vu>0n))continue;baseline++;order[0]++;indiv[0]++;
   const p=moms(q),v=loc(p,0),w=loc(p,1),y=loc(p,2),A=ab(v2),B=ab(v2*vm),e=U*U-4n*D*D;
   const ch=[p[3]-3n*p[1],p[4]-4n*p[2]+2n*p[0],p[5]-5n*p[3]+5n*p[1]];
   const tests=[true,[-1n,0n,1n].every(x=>evalQ(q,x)!==0n),
      p[1]>=-7n&&p[1]<=12n,p[2]>=5n&&p[2]<=24n,6n*p[2]>p[1]**2n,
      tr(q,U,D).every(x=>x>0n)&&tr(mirror(q),2n,1n).every(x=>x>0n),
      varia(tr(q,2n,1n))===1,varia(mob(q))===5,
      D*A<=(U-2n*D)*1024n,D*D*B<=e*1024n,
      A*D**6n*5n**5n<=(U-2n*D)*((10n-p[1])*D+U)**5n,
      B*D**12n*5n**5n<=e*((20n-p[2])*D*D+U*U)**5n,
      v>0n,det3(p[0],p[1],p[2],p[3],p[4])>0n,(v>0n&&v*y>w*w),
      ch.every((x,j)=>x>=-7n&&x*D**BigInt(j+3)<=10n*D**BigInt(j+3)+Tup[j+3]),
      ![[-2n,0n],[-3n,0n],[-1n,1n],[-1n,-1n]].some(v=>divQuad(q,v))
   ];
   let keep=true;
   tests.forEach((v,i)=>{if(i===0)return;if(v)indiv[i]++;else if(!first[i])first[i]=num(q);keep&&=v;if(keep)order[i]++;});
   if(keep){sturmCalls++;let real=sturm(q);if(real?.left===5&&real?.right===1)valid.push(num(q));}
   if(!false19&&tests[5]&&tests[6]&&tests[7]){let R=sturm(q);if(R&&(R.left!==5||R.right!==1))false19={q:num(q),R};}
   if(!false20&&tests[5]&&tests[13]&&tests[14]){let R=sturm(q);if(R&&(R.left!==5||R.right!==1))false20={q:num(q),R};}
 }
 return {boxN,baseline,rows:labels.map((label,i)=>({label,seq:order[i],indiv:indiv[i],first:first[i]})),sturmCalls,valid,false19,false20};
}
console.log(lehmerTraceBox());
```

Output `{"boxN":531441,"baseline":974,"rows":[{"label":"endpoint sign","seq":974,"indiv":974,"first":null},{"label":"integer roots","seq":872,"indiv":872,"first":[1,3,-4,1,0,-2,1]},{"label":"first moment","seq":872,"indiv":974,"first":null},{"label":"second moment","seq":352,"indiv":408,"first":[-1,-4,0,-1,3,-3,1]},{"label":"strict variance","seq":352,"indiv":842,"first":[-1,0,0,-4,4,-3,1]},{"label":"outside Taylor positivity","seq":352,"indiv":974,"first":null},{"label":"right Descartes","seq":352,"indiv":974,"first":null},{"label":"middle Mobius","seq":352,"indiv":974,"first":null},{"label":"individual end norm","seq":352,"indiv":974,"first":null},{"label":"joint end norm","seq":347,"indiv":645,"first":[-1,-4,-4,3,2,-3,1]},{"label":"first moment end norm","seq":334,"indiv":656,"first":[-1,-4,-4,3,2,-3,1]},{"label":"second moment joint end norm","seq":304,"indiv":874,"first":[-1,-4,-4,3,2,-3,1]},{"label":"scalar interval localization","seq":304,"indiv":974,"first":null},{"label":"Hankel3","seq":244,"indiv":433,"first":[-1,-4,-4,3,2,-3,1]},{"label":"interval localizing2","seq":145,"indiv":363,"first":[-1,0,-4,0,3,-3,1]},{"label":"Chebyshev moments","seq":81,"indiv":191,"first":[-1,-4,-4,3,2,-3,1]},{"label":"quadratic divisors","seq":81,"indiv":974,"first":null}],"sturmCalls":81,"valid":[],"false19":{"q":[-1,-4,-4,3,2,-3,1],"R":{"left":1,"right":1}},"false20":{"q":[-1,-4,0,3,-1,-2,1],"R":{"left":1,"right":1}}}`

```js
function auditTraceBox(){
 const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
 const q=(a,b=1n)=>{if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return[a/g,b/g];};
 const sub=([a,b],[c,d])=>q(a*d-b*c,b*d),mul=([a,b],[c,d])=>q(a*c,b*d),div=([a,b],[c,d])=>q(a*d,b*c);
 function nu(A,B){
  let a=A.slice();while(a.length>=B.length){let k=a.length-B.length,v=div(a.at(-1),B.at(-1));for(let j=0;j<B.length;j++)a[j+k]=sub(a[j+k],mul(B[j],v));while(a.length&&!a.at(-1)[0])a.pop();}
  return a.map(([a,b])=>[-a,b]);
 }
 function v(A,x,y){let s=0,p=0;for(let a of A){let z=0n;for(let i=0;i<a.length;i++){let [u,w]=a[i];let d=a.reduce((s,[u,w])=>s*w,1n);z+=u*(d/w)*x**BigInt(i)*y**BigInt(a.length-1-i);}const h=z<0n?-1:z>0n?1:0;if(h){s+=p!==0&&p!==h;p=h;}}return s;}
 function exactSturm(f){
   let A=[f.map(x=>q(BigInt(x))),f.slice(1).map((x,i)=>q(BigInt((i+1)*x)))];
   while(A.at(-1).length>1){let B=nu(A.at(-2),A.at(-1));if(!B.length)return null;A.push(B);}
   let a=v(A,-2n,1n),b=v(A,2n,1n),c=v(A,203n,100n);return [a-b,b-c];
 }
 function val(a,n,d){return a.reduce((s,v,i)=>s+v*n**i*d**(6-i),0);}
 let counts={},valid=[],C=0;
 for(let z=0;z<9**6;z++){
   let k=z,f=[];for(let i=0;i<6;i++){f.push(k%9-4);k=k/9|0;}f.push(1);
   if(val(f,-2,1)<=0||val(f,2,1)>=0||val(f,203,100)<=0)continue;C++;
   let a=exactSturm(f),key=a?.join()||"repeated";counts[key]=(counts[key]||0)+1;
   if(key==="5,1")valid.push(f);
 }
 return {C,counts,valid,controls:[[-1,-4,-4,3,2,-3,1],[-1,-4,0,3,-1,-2,1]].map(exactSturm)};
}
console.log(auditTraceBox());
```

Audit `{"C":974,"counts":{"1,1":806,"3,1":168},"valid":[],"controls":[[1,1],[1,1]]}`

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
 let tested=0,ws=0,cy=0;const prefixFails=Array(m).fill(0);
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
     passes[k-1]++;g.push(a);if(k<m&&!prefixSchur(g,m,k+1)){prefixFails[k-1]++;g.pop();continue;}dfs(k+1);g.pop();
   }
 }
 dfs(1);return {m,gram,passes,tested,ws,cy,prefixFails};
}


function prefixSchur(g,m,steps){
  const trace=Array(m+1).fill(0);for(let i=0;i<g.length;i++)trace[m-i]=g[i];
  const f=expf(trace),n=f.length-1;let q=f.map((x,j)=>x*pow(6n,j)*pow(5n,n-j));
  for(let k=0;k<steps;k++){
    let d=q.length-1,a=q[0],z=q[d];if(abs(a)>=abs(z))return false;
    const out=[];let d0=0n;for(let i=1;i<=d;i++){let b=z*q[i]-a*q[d-i];out.push(b);d0=gcd(d0,b);}
    q=d0>1n?out.map(x=>x/d0):out;
  }return true;
}
console.log(compare(6,true,8));

```

Prefix output `{"m":6,"gram":true,"passes":[25,199,891,2805,7049,14857],"tested":14857,"ws":1319,"cy":1001,"prefixFails":[0,0,0,14,170,0]}`
