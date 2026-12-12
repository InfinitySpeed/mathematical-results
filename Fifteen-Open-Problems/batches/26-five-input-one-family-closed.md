# One five-input obstruction family is closed for all weights

**Scoped theorem.** Let f be a Boolean function on five inputs rooted at 00000, with inclusion-minimal sensitive sets exactly {A}, {B}, {C}, {D,E}. Put squared edge weights a,b,c,p,q on the respective coordinates. The weighted sensitivity adjacency matrix has spectral radius satisfying λ² ≥ a+b+c+min(p,q), for every choice of nonnegative real weights. This does not close the other five-input antichain families or the general spectral problem.

## Proof

Complement f if necessary so the root value is zero. In the four slices indexed by D,E=00,10,01,11 (in bit-mask order), fix root outputs to 0,0,0,1. The bottom slice additionally fixes its three one-bit neighbors to 1. The number of completions is 16·128³ = 33,554,432; because the four specified blocks cover all coordinates, any other nonempty sensitive set contains one of them.

By monotonicity of the spectral radius of a nonnegative symmetric matrix, lower both selector capacities to d=min(p,q). It suffices to treat the positive cone (boundaries follow by continuity). If the four slices have different ABC coefficients in their unique multilinear expansions, some monomial contains ABC and at least one selector. The weighted Huang bound then suffices. For integer capacities, that bound follows by substituting disjoint ANDs of the relevant arity into each variable, using the exact heterogeneous spectral composition rule and the spectral form of Huang's inequality from [Aaronson et al.](https://arxiv.org/abs/2010.12629). Distinct outer monomials remain distinct, each weighted monomial degree becomes its ordinary degree, and AND on k bits has spectral radius √k. Scaling and continuity extend to real capacities. Exactly 164,493 tables remain at this stage. The previous [structural proof](25-five-input-singletons-and-pair.md) certifies a further 81,927 independently of weights.

Permuting A,B,C preserves that remaining table set, so check only the weight order a≤b≤c across the whole set (this is not a claim that a certificate valid in one ordered cone works for each labeling). Let x=a+b+c+d and H=xI−A², with A the weighted symmetric sensitivity adjacency matrix. If any principal submatrix of H has determinant ≤0, then H cannot be positive definite, and λ²≥x. Since the cube is bipartite, check one parity at a time. H diagonal is x minus incident capacities. For same-parity vertices at distance two, off-diagonal entries are minus the number of sensitive two-step paths times the square root of the product of capacities in the two coordinates. Other off-diagonal entries vanish. In determinant terms the weight exponents are integers: cyclic products use each bit-flip coordinate an even number of times. Coefficientwise nonpositivity after a substitution by nonnegative increments gives the desired certificate throughout that cone. No numerical eigenvalue tests are used.

## Independent exact replay

Starting from 82,566 tables: unsorted single stars cover 51,570, and unsorted 2×2 minors cover 15,666 further. The remaining 15,330 are processed on the ordered cone a=u,b=u+v,c=u+v+w (normalizing d=1). Ordered 2×2 determinants cover 6,256; ordered 3×3 determinants cover 8,794 (including non-triangular path principal submatrices); 4×4 determinants cover 270; 5×5 determinants cover 3. Seven tables remain on the unsplit cone. Split at d, placing it in each of the four positions among a≤b≤c, and substitute nonnegative consecutive differences for the ordered capacities. All 28 table–cone pairs now have certificates: 17 of size 2 and 11 of size 3. This finishes the family. For the final step the replay uses integer similarity directly (edge weight w for bit 0→1 and 1 for 1→0) and expands determinants by permutations, differing from the preceding symmetric-entry calculation.

The exact replay follows in JavaScript. These are counts of table instances and certificates, not counts of independent research hypotheses. For comparison, [Meiburg](https://arxiv.org/abs/2608.00851) gives counterexamples to the unrestricted quadratic inequality; this theorem concerns a small and explicitly specified class.

```js
function check() {
const D=f=>(f>>7&1)-(f>>6&1)-(f>>5&1)-(f>>3&1)+(f>>4&1)+(f>>2&1)+(f>>1&1)-(f&1);
const L=Array.from({length:256},(_,i)=>i), lists=[L.filter(f=>(f&23)===22),L.filter(f=>!(f&1)),L.filter(f=>!(f&1)),L.filter(f=>f&1)];
const pa=x=>{let t=0;while(x){t^=1;x&=x-1}return t};
const pairs=[];for(let x=0;x<32;x++)for(let y=x+1;y<32;y++){let d=x^y;if(d&&(d&(d-1))&&!((d&(d-1))&((d&(d-1))-1))){let i=d&-d,j=d^i;pairs.push([x,y,i,j]);}}
const hist={};let remaining=[],n=0;
for(let d=0;d<4;d++){
 const G=lists.map(l=>l.filter(s=>D(s)===d));
 for(let a of G[0])for(let b of G[1])for(let c of G[2])for(let e of G[3]){
 if((b&22)===22||(c&22)===22||!(b&c&22))continue;
 n++;const ss=[a,b,c,e],F=x=>ss[x>>3]>>(x&7)&1;
 let E=Array.from({length:32},(_,x)=>[1,2,4,8,16].reduce((z,k)=>z|((F(x)!==F(x^k))?k:0),0));
 if(E.some(m=>(m&7)===7&&(m&24))){hist.star=(hist.star||0)+1;continue}
 let found=false;
 for(let [x,y,i,j] of pairs){
 let k=+!!((E[x]&i)&&(E[y]&j)) + +!!((E[x]&j)&&(E[y]&i));if(!k)continue;
 let P=Array(16).fill(0);const dx=[1-+(!!(E[x]&8))-+(!!(E[x]&16)),+!(E[x]&1),+!(E[x]&2),+!(E[x]&4)];
 const dy=[1-+(!!(E[y]&8))-+(!!(E[y]&16)),+!(E[y]&1),+!(E[y]&2),+!(E[y]&4)];
 const ix=u=>u>4?0:1+Math.log2(u);const key=(i,j)=>Math.min(i,j)*4+Math.max(i,j);
 for(let v=0;v<4;v++)for(let w=0;w<4;w++)P[key(v,w)]+=dx[v]*dy[w];
 P[key(ix(i),ix(j))]-=k*k;
 if(P.every(v=>v<=0)){found=true;break;}
 }
 if(found){hist.pair=(hist.pair||0)+1;continue;}
 remaining.push(ss);
 }
}
return {n,hist,remaining};
}

function sorted(rem){
const pc=x=>{let i=0;while(x){x&=x-1;i++}return i};const linear=[[1],[4],[4,16],[4,16,64]], idx=u=>u>4?0:1+Math.log2(u);
const T=[],K=[],ps=Array.from({length:32},()=>Array(32));for(let x=0;x<32;x++)for(let y=x+1;y<32;y++)if(pc(x^y)===2){let i=(x^y)&-(x^y),j=x^y^i;let p=[i,j,linear[idx(i)].flatMap(v=>linear[idx(j)].map(w=>v+w))];ps[x][y]=p;K.push([x,y,p]);}
for(let x=0;x<32;x++)for(let y=x+1;y<32;y++)for(let z=y+1;z<32;z++){let P=[ps[y][z],ps[x][z],ps[x][y]];if(P.filter(Boolean).length<2)continue;
 const counts={};for(const p of P)if(p)for(const m of p.slice(0,2))counts[m]=(counts[m]||0)+1;
 const cross=P.every(Boolean)?Object.entries(counts).reduce((a,[m,k])=>{if(k%2)throw 1;for(let i=0;i<k/2;i++)a=a.flatMap(v=>linear[idx(+m)].map(w=>v+w));return a},[0]):null;
 T.push([[x,y,z],P,cross]);}
const left=[],counts=[0,0],P=new Int16Array(193),diag=m=>[[1-!!(m&8)-!!(m&16),1],[+(!(m&1))+(!(m&2))+(!(m&4)),4],[+(!(m&2))+(!(m&4)),16],[+(!(m&4)),64]].filter(x=>x[0]);
const ncommon=(E,x,y,p)=>{if(!p)return 0;let a=E[x],b=E[y];return +!!((a&p[0])&&(b&p[1])) + +!!((a&p[1])&&(b&p[0]));};
const noPositive=(P,keys)=>{for(const k of keys)if(P[k]>0)return false;return true};
let m2=[],m3=[];for(const i of [1,4,16,64])for(const j of [1,4,16,64]){m2.push(i+j);for(const k of [1,4,16,64])m3.push(i+j+k)}
m2=[...new Set(m2)];m3=[...new Set(m3)];
table:for(const ss of rem){
 const F=x=>ss[x>>3]>>(x&7)&1,E=Array.from({length:32},(_,x)=>[1,2,4,8,16].reduce((z,k)=>z|((F(x)!==F(x^k))?k:0),0)),ds=E.map(diag);
 for(const [x,y,p] of K){let k=ncommon(E,x,y,p);if(!k)continue;P.fill(0);for(let [a,i] of ds[x])for(let [b,j] of ds[y])P[i+j]+=a*b;for(let z of p[2])P[z]-=k*k;
 if(noPositive(P,m2)){counts[0]++;continue table;}}
 for(const [vs,ps,cross] of T){let c=ps.map((p,t)=>ncommon(E,vs[(t+1)%3],vs[(t+2)%3],p));if(c.filter(Boolean).length<2)continue;
 P.fill(0);const [A,B,C]=vs.map(x=>ds[x]);
 for(const [p,i] of A)for(const [q,j] of B)for(const [r,k] of C)P[i+j+k]+=p*q*r;
 for(let t=0;t<3;t++)if(c[t])for(let [p,i] of ds[vs[t]])for(let q of ps[t][2])P[i+q]-=p*c[t]*c[t];
 if(c.every(Boolean))for(const v of cross)P[v]-=2*c[0]*c[1]*c[2];
 if(noPositive(P,m3)){counts[1]++;continue table;}
 }
 left.push(ss);
}
return {left,counts,T:T.length};
}

function four(rem){
 const parity=x=>{let b=0;while(x){x&=x-1;b^=1}return b};
 const pop=x=>{let b=0;while(x){x&=x-1;b++}return b};
 const index=u=>u>4?1:u===1?5:u===2?25:125,lin=[[1],[5],[5,25],[5,25,125]], ix=u=>u>4?0:1+Math.log2(u);
 const diagonal=m=>[[1-!!(m&8)-!!(m&16),1],[+(!(m&1))+(!(m&2))+(!(m&4)),5],[+(!(m&2))+(!(m&4)),25],[+(!(m&4)),125]].filter(x=>x[0]);
 const combos=[],perms=[];
 const run=(a,l)=>{if(!l.length){let s=1;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(a[i]>a[j])s=-s;perms.push([a,s]);return;}for(let v of l)run([...a,v],l.filter(w=>w!==v));};run([],[0,1,2,3]);
 for(let x=0;x<32;x++)for(let y=x+1;y<32;y++)for(let z=y+1;z<32;z++)for(let w=z+1;w<32;w++){
 let v=[x,y,z,w];if(!v.every(u=>parity(u)===parity(x)))continue;
 let seen=new Set([x]);for(let i=0;i<4;i++)for(let a of seen)for(let b of v)if(pop(a^b)===2)seen.add(b);if(seen.size===4)combos.push(v);
 }
 const keys=[];for(let a=0;a<=4;a++)for(let b=0;a+b<=4;b++)for(let c=0;a+b+c<=4;c++)keys.push(a+5*b+25*c+125*(4-a-b-c));
 let left=[],witnesses=[];
 table:for(let ss of rem){
 const F=x=>ss[x>>3]>>(x&7)&1,E=Array.from({length:32},(_,x)=>[1,2,4,8,16].reduce((z,k)=>z|((F(x)!==F(x^k))?k:0),0)),ds=E.map(diagonal);
 const edge=Array.from({length:32},()=>Array(32));for(let x=0;x<32;x++)for(let y=x+1;y<32;y++)if(pop(x^y)===2){let i=(x^y)&-(x^y),j=x^y^i;
 let k=+!!((E[x]&i)&&(E[y]&j)) + +!!((E[x]&j)&&(E[y]&i));if(k)edge[x][y]=edge[y][x]=[i,j,k];}
 const P=new Int16Array(501),cache=new Map();
 const terms=power=>{if(cache.has(power))return cache.get(power);let z=[0];for(let j=0;j<4;j++)for(let i=0;i<(power>>(4*j)&15);i++)z=z.flatMap(v=>lin[j].map(w=>v+w));cache.set(power,z);return z;};
 for(let v of combos){
  let seen=new Set([v[0]]);for(let a of seen)for(let b of v)if(edge[a][b])seen.add(b);if(seen.size<4)continue;
  P.fill(0);
  perm:for(const [p,sign] of perms){
    let s=sign,power=0,diag=[];
    for(let i=0;i<4;i++){if(p[i]===i){diag.push(ds[v[i]]);continue;}let e=edge[v[i]][v[p[i]]];if(!e)continue perm;s*=-e[2];power+=(1<<(4*ix(e[0])))+(1<<(4*ix(e[1])));}
    for(let j=0;j<4;j++)if(power>>(4*j)&1)throw Error("Nonintegral weight");power>>=1;
    const add=(j,m,c)=>{if(j===diag.length){for(let z of terms(power))P[m+z]+=c;return;}for(let [f,k] of diag[j])add(j+1,m+k,c*f);};
    add(0,0,s);
  }
  if(keys.every(k=>P[k]<=0)){witnesses.push([ss,v]);continue table;}
 }
 left.push(ss);
 }
 return {left,witnesses,combos:combos.length};
}

function five(rem){
 const parity=x=>{let b=0;while(x){x&=x-1;b^=1}return b};
 const pop=x=>{let b=0;while(x){x&=x-1;b++}return b};
 const index=u=>u>4?1:u===1?6:u===2?36:216,lin=[[1],[6],[6,36],[6,36,216]], ix=u=>u>4?0:1+Math.log2(u);
 const diagonal=m=>[[1-!!(m&8)-!!(m&16),1],[+(!(m&1))+(!(m&2))+(!(m&4)),6],[+(!(m&2))+(!(m&4)),36],[+(!(m&4)),216]].filter(x=>x[0]);
 const combos=[],perms=[];
 const run=(a,l)=>{if(!l.length){let s=1;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(a[i]>a[j])s=-s;perms.push([a,s]);return;}for(let v of l)run([...a,v],l.filter(w=>w!==v));};run([],[0,1,2,3,4]);
 for(let x=0;x<32;x++)for(let y=x+1;y<32;y++)for(let z=y+1;z<32;z++)for(let w=z+1;w<32;w++){
 for(let h=w+1;h<32;h++){let v=[x,y,z,w,h];if(!v.every(u=>parity(u)===parity(x)))continue;
 let seen=new Set([x]);for(let i=0;i<4;i++)for(let a of seen)for(let b of v)if(pop(a^b)===2)seen.add(b);if(seen.size===5)combos.push(v);}
 }
 const keys=[];for(let a=0;a<=5;a++)for(let b=0;a+b<=5;b++)for(let c=0;a+b+c<=5;c++)keys.push(a+6*b+36*c+216*(5-a-b-c));
 let left=[],witnesses=[];
 table:for(let ss of rem){
 const F=x=>ss[x>>3]>>(x&7)&1,E=Array.from({length:32},(_,x)=>[1,2,4,8,16].reduce((z,k)=>z|((F(x)!==F(x^k))?k:0),0)),ds=E.map(diagonal);
 const edge=Array.from({length:32},()=>Array(32));for(let x=0;x<32;x++)for(let y=x+1;y<32;y++)if(pop(x^y)===2){let i=(x^y)&-(x^y),j=x^y^i;
 let k=+!!((E[x]&i)&&(E[y]&j)) + +!!((E[x]&j)&&(E[y]&i));if(k)edge[x][y]=edge[y][x]=[i,j,k];}
 const P=new Int32Array(1081),cache=new Map();
 const terms=power=>{if(cache.has(power))return cache.get(power);let z=[0];for(let j=0;j<4;j++)for(let i=0;i<(power>>(4*j)&15);i++)z=z.flatMap(v=>lin[j].map(w=>v+w));cache.set(power,z);return z;};
 for(let v of combos){
  let seen=new Set([v[0]]);for(let a of seen)for(let b of v)if(edge[a][b])seen.add(b);if(seen.size<5)continue;
  P.fill(0);
  perm:for(const [p,sign] of perms){
    let s=sign,power=0,diag=[];
    for(let i=0;i<5;i++){if(p[i]===i){diag.push(ds[v[i]]);continue;}let e=edge[v[i]][v[p[i]]];if(!e)continue perm;s*=-e[2];power+=(1<<(4*ix(e[0])))+(1<<(4*ix(e[1])));}
    for(let j=0;j<4;j++)if(power>>(4*j)&1)throw Error("Nonintegral weight");power>>=1;
    const add=(j,m,c)=>{if(j===diag.length){for(let z of terms(power))P[m+z]+=c;return;}for(let [f,k] of diag[j])add(j+1,m+k,c*f);};
    add(0,0,s);
  }
  if(keys.every(k=>P[k]<=0)){witnesses.push([ss,v]);continue table;}
 }
 left.push(ss);
 }
 return {left,witnesses,combos:combos.length};
}

function split(rem){
 const pop=x=>{let b=0;while(x){x&=x-1;b++}return b},ix=u=>u>4?3:Math.log2(u);
 const orders=[[3,0,1,2],[0,3,1,2],[0,1,3,2],[0,1,2,3]], base=[1,5,25,125],all=Array.from({length:32},(_,i)=>i);
 const groups=[all.filter(x=>!(pop(x)%2)),all.filter(x=>pop(x)%2)];
 let output=[];
 for(const raw of rem)for(const order of orders){
  const linear=order.map((_,i)=>base.slice(0,i+1));const L=Array.from({length:4},(_,i)=>linear[order.indexOf(i)]);
  const F=x=>raw[x>>3]>>(x&7)&1, E=all.map(x=>[1,2,4,8,16].filter(k=>F(x)!==F(x^k)));
  const M=all.map(x=>all.map(y=>{if(x===y){
    const c=[1-(E[x].includes(1)),1-(E[x].includes(2)),1-(E[x].includes(4)),1-(E[x].includes(8))-(E[x].includes(16))];
    const V={};for(let k=0;k<4;k++)for(let t of L[k])V[t]=(V[t]||0)+c[k];return Object.entries(V).filter(([_,c])=>c).map(([v,c])=>[+v,c]);
  }let J=E[x].map(i=>[i,x^i]).filter(([_,v])=>E[y].includes(y^v)&&pop(y^v)===1);
   const p={};for(let [i,v] of J)for(let t of ((x&i)?[0]:L[ix(i)]))for(let s of ((v&(v^y))?[0]:L[ix(v^y)]))p[s+t]=(p[s+t]||0)-1;
   return Object.entries(p).map(([v,c])=>[+v,c]);}));
   let win=null;
   for(let n=2;n<=4&&!win;n++){
    const P=new Int32Array(501), perms=[];
    function perm(a,l){if(!l.length){let s=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(a[i]>a[j])s=-s;perms.push([a,s]);return;}for(let v of l)perm([...a,v],l.filter(w=>w!==v))}
    perm([],Array.from({length:n},(_,i)=>i));
    function go(v,G,start){
     if(v.length<n){for(let i=start;i<=G.length-n+v.length&&!win;i++)go([...v,G[i]],G,i+1);return;}
     let seen=new Set([v[0]]);for(let a of seen)for(let b of v)if(M[a][b].length)seen.add(b);if(seen.size<n)return;
     P.fill(0);for(const [p,s] of perms){
      let ms=p.map((j,i)=>M[v[i]][v[j]]);if(ms.some(a=>!a.length))continue;
      function prod(j,k,c){if(j===n){P[k]+=c;return;}for(const [k2,c2] of ms[j])prod(j+1,k+k2,c*c2);}
      prod(0,0,s);
     }
     if(P.every(x=>x<=0))win=v;
    }
    for(let G of groups)if(!win)go([],G,0);
   }
   output.push({raw,order,win});
 }
 return output;
}
const r=check(), s=sorted(r.remaining), t=four(s.left), z=five(t.left), h=split(z.left);
const got=[r.n,r.hist.star,r.hist.pair,s.counts[0],s.counts[1],t.witnesses.length,z.witnesses.length,z.left.length,h.length,h.filter(x=>!x.win).length];
const expected=[82566,51570,15666,6256,8794,270,3,7,28,0];
if(JSON.stringify(got)!==JSON.stringify(expected))throw new Error(JSON.stringify(got));
console.log(got,h);
```
