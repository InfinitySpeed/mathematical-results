# Round 2: square-site percolation and the Kelvin problem

## 11. Square-site percolation
No new bound on the infinite-volume threshold. Public comparison: Seung preprint, exact reported interval [2251/4000, 251/400], https://hexagonmath.org/pdf/2612.00400v2.

Three distinct hypotheses tested:
1. Nearest-neighbor open left–right crossing and nearest-neighbor closed top–bottom crossing are complementary. False, exactly 23510 exceptional configurations among 74896 configurations from nine 2×2 through 4×4 rectangles. For 2×2, an open diagonal and closed opposite diagonal give neither crossing.
2. If the closed paths can also use diagonal neighbors, the corresponding complementary identity survived all 74896 enumerated configurations. This tests the finite planar matching-lattice dichotomy, not an equality of two square-site thresholds. Both connectivity hypotheses reused the same enumeration; do not sum the counts as distinct microstates.
3. The root p where left–right crossing has probability 1/2 is a geometry-independent finite-size surrogate. False without a shape restriction: at fixed height m, an all-closed column blocks crossing, so R_nm(p) ≤ (1−(1−p)^m)^n→0 for every p<1 and the median crossing parameter tends to 1. At fixed width n, any all-open row gives crossing, so R_nm(p) ≥1−(1−p^n)^m→1 for every p>0, and the median tends to 0. The nine exact crossing polynomials below give the numerical comparison. This does not exclude suitable fixed-aspect asymptotic finite-size scaling.

Per-rectangle counts, polynomial coefficients in the unnormalized Bernstein basis p^k(1−p)^(nm−k), approximate half-crossing roots:
```json
[
  {
    "n": 2,
    "m": 2,
    "samples": 16,
    "wrong": [
      2,
      0
    ],
    "first": 6,
    "siteHalf": 0.5411961001461971,
    "coef": [
      0,
      0,
      2,
      4,
      1
    ]
  },
  {
    "n": 2,
    "m": 3,
    "samples": 64,
    "wrong": [
      10,
      0
    ],
    "first": 6,
    "siteHalf": 0.4542020189474065,
    "coef": [
      0,
      0,
      3,
      12,
      15,
      6,
      1
    ]
  },
  {
    "n": 2,
    "m": 4,
    "samples": 256,
    "wrong": [
      40,
      0
    ],
    "first": 6,
    "siteHalf": 0.3988779070671695,
    "coef": [
      0,
      0,
      4,
      24,
      54,
      56,
      28,
      8,
      1
    ]
  },
  {
    "n": 3,
    "m": 2,
    "samples": 64,
    "wrong": [
      10,
      0
    ],
    "first": 14,
    "siteHalf": 0.6405124488065492,
    "coef": [
      0,
      0,
      0,
      2,
      8,
      6,
      1
    ]
  },
  {
    "n": 3,
    "m": 3,
    "samples": 512,
    "wrong": [
      118,
      0
    ],
    "first": 14,
    "siteHalf": 0.5592963160013236,
    "coef": [
      0,
      0,
      0,
      3,
      22,
      59,
      67,
      36,
      9,
      1
    ]
  },
  {
    "n": 3,
    "m": 4,
    "samples": 4096,
    "wrong": [
      1070,
      0
    ],
    "first": 14,
    "siteHalf": 0.5071841138905908,
    "coef": [
      0,
      0,
      0,
      4,
      42,
      184,
      430,
      572,
      454,
      220,
      66,
      12,
      1
    ]
  },
  {
    "n": 4,
    "m": 2,
    "samples": 256,
    "wrong": [
      40,
      0
    ],
    "first": 30,
    "siteHalf": 0.6980323040676697,
    "coef": [
      0,
      0,
      0,
      0,
      2,
      12,
      18,
      8,
      1
    ]
  },
  {
    "n": 4,
    "m": 3,
    "samples": 4096,
    "wrong": [
      1070,
      0
    ],
    "first": 30,
    "siteHalf": 0.6197700523645417,
    "coef": [
      0,
      0,
      0,
      0,
      3,
      32,
      134,
      282,
      317,
      194,
      66,
      12,
      1
    ]
  },
  {
    "n": 4,
    "m": 4,
    "samples": 65536,
    "wrong": [
      21150,
      0
    ],
    "first": 30,
    "siteHalf": 0.5697241339680272,
    "coef": [
      0,
      0,
      0,
      0,
      4,
      60,
      390,
      1452,
      3416,
      5272,
      5414,
      3736,
      1752,
      560,
      120,
      16,
      1
    ]
  }
]
```

Replay JS:
```js
console.log(Function("function cross(n,m,s,adj){ let seen=0,q=[]; for(let y=0;y<m;y++){let k=y*n;if(s&(1<<k)){seen|=1<<k;q.push(k)}} for(let t=0;t<q.length;t++){let k=q[t],x=k%n,y=k/n|0;if(x==n-1)return true;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){if(!i&&!j||adj===4&&i&&j)continue;let a=x+i,b=y+j,h=b*n+a;if(a>=0&&a<n&&b>=0&&b<m&&((s&~seen)&(1<<h))){seen|=1<<h;q.push(h)}}}return false}\nfunction rot(n,m,s){let o=0;for(let y=0;y<m;y++)for(let x=0;x<n;x++)if(s&(1<<(y*n+x)))o|=1<<(x*m+y);return o}\nlet outcomes=[]; for(let n=2;n<=4;n++)for(let m=2;m<=4;m++){let N=n*m,full=(1<<N)-1, coef=[Array(N+1).fill(0),Array(N+1).fill(0)], wrong=[0,0], first=null;for(let s=0;s<=full;s++){let k=s.toString(2).replace(/0/g,'').length,a=cross(n,m,s,4),b=cross(m,n,rot(n,m,full^s),4),c=cross(m,n,rot(n,m,full^s),8);coef[0][k]+=a;coef[1][k]+=cross(n,m,s,8);wrong[0]+=a===b;wrong[1]+=a===c;if(a===b&&first===null)first=s}let f=(p,co)=>co.reduce((s,c,k)=>s+c*p**k*(1-p)**(N-k),0);let lo=0.01,hi=0.99;for(let t=0;t<60;t++){let u=(lo+hi)/2;if(f(u,coef[0])>0.5)hi=u;else lo=u} outcomes.push({n,m,samples:full+1,wrong,first,siteHalf:(lo+hi)/2,coef:coef[0]})}\nreturn outcomes;")());
```

## 12. Equal-volume Kelvin problem
Three hypotheses addressed: a common affine deformation can lower interface area of an isotropic normal measure (one structural class); optimizing box side lengths can beat A15; optimizing the regular hexagonal prism aspect can beat A15. In the first class, three different fixed polyhedral tilings (cube, FCC rhombic dodecahedron, BCC truncated octahedron) were used as test controls, 500 trial matrices each.

Theorem. Any periodic unit-volume partition with weighted unit normal measure μ on its interfaces such that ∫nnᵀ dμ=(μ(S²)/3)I is an absolute minimizer under common affine maps with |det F|=1; equality only for orthogonal F. In particular this rules out global affine strains of a cubic-symmetry realization of Weaire–Phelan, not relative motions of cells or bending its interfaces.

Proof. Cofactor area formula gives new interface area integral ∫‖F^(−T)n‖dμ. Let S=(F^(−1)F^(−T))^(1/2) or equivalently choose the positive polar factor S=((F^(−T))ᵀ F^(−T))^(1/2) for the action on n, so ‖F^(−T)n‖=‖Sn‖. The correct factor in this norm is the latter, S=(F^(−1)F^(−T))^(1/2). Cauchy–Schwarz gives ‖Sn‖≥nᵀSn; integrate and obtain μ(S²)tr(S)/3 ≥ μ(S²), since S positive and det S=1. Equality forces all three singular values equal to one, hence F orthogonal. Cubic symmetry of μ gives the isotropic identity by sign changes on pairs of axes and permutations; the area cofactor formula also holds for rectifiable interfaces. Nothing here proves local stability under nonaffine deformations.

Box with abc=1: full cell area 2(ab+bc+ca)≥6 by AM–GM (cube attains). Regular hexagonal prism with unit volume and side t: with k=3√3/2, full cell area 2kt²+6/(kt), minimized at t=(3/(2k²))^(1/3) (derivative changes from negative to positive), area ≈5.719105758. Both exceed reported relaxed A15 full cell area ≈5.28833899, https://hexagonmath.org/pdf/2612.00384v1 (numeric comparator, not an exact optimality result).

Trial min/max area ratios and below-baseline counts, then unit-volume full-cell areas for cube, FCC, BCC, optimized prism:
```json
{
  "summ": [
    [
      1.0552925788513459,
      3.8357481698422937,
      0
    ],
    [
      1.0393054996963098,
      4.879794827383186,
      0
    ],
    [
      1.0415436553676056,
      5.127958453937964,
      0
    ]
  ],
  "polyhedra": [
    6,
    5.345392308842037,
    5.314739699971957,
    5.71910575798162
  ]
}
```

Replay JS:
```js
console.log(Function("const rt=Math.sqrt, dirs=(k)=>{let a=[];for(let x of [-1,0,1])for(let y of [-1,0,1])for(let z of [-1,0,1])if(x*x+y*y+z*z===k)a.push([x/rt(k),y/rt(k),z/rt(k)]);return a}, cub=dirs(1),fcc=dirs(2),bcc=dirs(3), s=Math.sin,c=Math.cos;\nconst mm=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((u,m,i)=>u+m*B[i][j],0)));\nconst rotate=(a,b)=>mm([[c(a),-s(a),0],[s(a),c(a),0],[0,0,1]],[[1,0,0],[0,c(b),-s(b)],[0,s(b),c(b)]]);\nfunction evalRatio(A,D,w){return D.reduce((q,v,i)=>q+w(i)*Math.hypot(...A.map(r=>r.reduce((u,m,j)=>u+m*v[j],0))),0)/D.reduce((q,_,i)=>q+w(i),0)}\nconst outcomes=[];\nfor(let j=0;j<500;j++){let a=1/3+((j*193)%503)/180,b=1/3+((j*271)%503)/180,d=1/(a*b),u=((j*317)%503-251)/140,v=((j*227)%503-251)/140,w=((j*293)%503-251)/140;let T=mm([[a,u,v],[0,b,w],[0,0,d]],rotate(j*0.371,j*0.723));outcomes.push([evalRatio(T,cub,()=>1),evalRatio(T,fcc,()=>1),evalRatio(T,[...cub,...bcc],i=>i<6?1:3*rt(3)/2)])}\nlet k=3*rt(3)/2,t=(3/(2*k*k))**(1/3),summ=outcomes[0].map((_,i)=>[Math.min(...outcomes.map(o=>o[i])),Math.max(...outcomes.map(o=>o[i])),outcomes.filter(o=>o[i]<1-1e-12).length]);return {summ,polyhedra:[6,8*rt(2)/(16*rt(3)/9)**(2/3),(6+12*rt(3))/(8*rt(2))**(2/3),2*k*t*t+6/(k*t)]};")());
```

No claimed novelty or global solution. The 1,500 affine evaluations are parameter instances, not 1,500 structural hypotheses. Suggested next distinct tracts: periodic relative-site affine or weighted Laguerre modes outside the 8/64-cell certificate; strengthen a finite-size percolation comparison using a proof-producing exact transfer matrix, not a surrogate median.
