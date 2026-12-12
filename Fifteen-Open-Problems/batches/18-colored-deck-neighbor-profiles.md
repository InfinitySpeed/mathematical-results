# Colored-deck profile reconstruction: an all-orders terminal condition

## Model and theorem

Let G be a finite simple vertex-colored graph of order n≥3. A deck entry is the color-preserving isomorphism class of G−v, multiplicities retained. Color names are labels shared across cards (not scope-local renamings). For c a vertex color, let P_c(d) count vertices of color c with neighbor-profile vector d, where d_j counts their neighbors of color j. The colored deck reconstructs every P_c.

Fix any card K=G−v; both its deleted color t and the full neighbor profile d(v) are recovered from the deck. Separate the vertices in K into cells by their vertex color and K-neighbor-profile. Within each cell, the deck recovers how many vertices must be adjacent to v. If every partially selected cell is a twin class in K, then G is reconstructible from its deck. Here twins means any two vertices in that cell have identical neighbors outside the pair, so the transposition is a color-preserving graph automorphism. The statement concerns an existential choice of card K; try all cards and accept any satisfying the criterion. Identical-neighborhood tests are not necessary for reconstruction.

## Proof

1. Recover full palette size counts by counting occurrences across all cards and dividing by n−1. For each unordered pair of colors recover its parent edge count by summing the card edge counts of that type and dividing by n−2. Relative to the full palette, each card identifies t; relative to full edge counts, the losses in (t,j)-type edges give each d_j(v), including j=t.
2. For all nonnegative vectors a with |a|≤n−2, the centered-moment M_c(a)=Σ_{color(u)=c}∏_j binom(d_j(u),a_j) counts choices of one marked center and an unordered subset of selected neighbors of each required color. No induced-star restriction is made on leaf-leaf edges. Such a marked object survives each deletion outside its 1+|a| chosen vertices, so recover M_c(a) by summing the card moments and dividing by n−1−|a|. At |a|=n−1 there is only one possible bounded vector for a fixed center color c: the full palette minus c. Its moment is the number of universal vertices of color c, recovered by counting cards with deleted color c and deleted full degree n−1 (Step 1). Invert M_c(a)=Σ_{d≥a}P_c(d)∏binom(d_j,a_j) by descending |a|. Diagonal coefficients are one; distinct vectors of equal total do not dominate each other.
3. For each surviving vertex color c, subtract the deleted vertex profile from its parent count when c=t. Fix all coordinates except t and index the remaining coordinate by j. Let N_j be the resulting parent count on survivors, M_j the count on the card, and w_j the number of vertices in original bin j adjacent to v. Each such neighbor goes down one in coordinate t, while nonneighbors stay in their bins. Thus M_j=N_j−w_j+w_{j+1}, and w_j=N_j+w_{j+1}−M_j, uniquely computable starting from zero beyond the largest coordinate. The cell of card index j requires exactly w_{j+1} attachments to v. This is feasible because the input really is a deck.
4. Force all/none cells. In any partial cell which is a twin class, every transposition is a color-preserving automorphism of K. These transpositions fix all other cells pointwise. Consequently any two permitted attachment sets differ by a product of automorphisms, and each extension is isomorphic. No assumption of existence of an identifiable full labeling is made.

This proof generalizes the degree-gap terminal test. A simpler special case: for some deletable color t, suppose no parent color c has two possible full profiles differing by e_t (e.g. t-neighbor counts have a single parity within each vertex color). Then all cells are forced on any t-deleted card. A brute completion search with known quotas is bounded by the product of binomial coefficients binom(M_j,w_{j+1}), not 2^(n−1), but uniqueness is not claimed if the condition fails.

## Witnesses

K_{2,3} with sides colored red/blue has consecutive ordinary degree types {2,3}, no singleton color, and succeeds by the colored profile test. K_{m,m+1}, m≥2, gives arbitrarily large witnesses, with K_{4,5} specifically providing a nine-vertex terminal core that singleton peeling cannot shrink. For the substantive partial-cell case, the monochromatic P4 has consecutive degrees {1,2}; deleting an endpoint gives P3. Exactly one of the two degree-1 vertices in that card must be attached, as only one of them originally had degree 2; they are twins, so both choices give P4.

A prior source for degree-gap / strong reconstruction is https://combinatorialpress.com/article/ars/Volume%20130/volume-130-paper-31.pdf (Theorem 4.27 and preceding lemmas). This note claims its proved scope, not priority or a global reconstruction result.

## Exact diagnostic replay

The standalone code below validates moment inversion and wounded bucket recurrence against the true histograms on 500 deterministic graph/color configurations of orders 3–10. The reference uses the true deleted full profile for the recurrence; its deck recovery is independently immediate by Step 1, and its total degree is checked in the moment inversion itself. These are configuration-level verification checks, not 500 independent search methods.

```js
function check(n,c,edges){const k=Math.max(...c)+1;let es=Array.from({length:n},()=>[]);for(const [a,b] of edges){es[a].push(b);es[b].push(a);}
const mk=(vs)=>{const F=vs.map(i=>{let ds=Array(k).fill(0);for(let j of es[i])if(vs.includes(j))ds[c[j]]++;return [c[i],ds];});return F};
const U=Array.from({length:n},(_,i)=>i), full=mk(U), ds=U.map(v=>mk(U.filter(u=>u!==v)));
const col=c.map((a,i)=>ds[i].map(x=>x[0]));const key=(a,d)=>a+':'+d.join(',');
const hist=(pts)=>{const m=new Map;for(const [a,d] of pts){let b=key(a,d);m.set(b,(m.get(b)||0)+1);}return m;};
const C=Array(k).fill(0);for(const v of c)C[v]++;
function vector(cb,i=0,a=[]){if(i===k){cb(a);return;}for(let j=0;j<=C[i];j++)vector(cb,i+1,[...a,j]);}
const bn=(x,y)=>{let r=1;if(x<y)return 0;for(let i=1;i<=y;i++)r=r*(x-y+i)/i;return r;};
const parentE=ds.reduce((s,D)=>s+D.reduce((h,[a,d])=>h+d.reduce((q,z)=>q+z),0)/2,0)/(n-2);
let hm=new Map;for(let a=0;a<k;a++){let rows=[];vector(v=>{if(v[a]<C[a]&&v.reduce((h,i)=>h+i,0)<n)rows.push(v)});rows.sort((x,y)=>y.reduce((h,i)=>h+i,0)-x.reduce((h,i)=>h+i,0));
const cnt=(D,v)=>D.reduce((h,[b,d])=>h+(a!==b?0:d.reduce((q,z,j)=>q*bn(z,v[j]),1)),0);
for(const v of rows){const t=v.reduce((h,i)=>h+i,0);let m=t===n-1?ds.filter((D,i)=>c[i]===a&&parentE-D.reduce((z,[b,d])=>z+d.reduce((h,q)=>h+q),0)/2===n-1).length:ds.reduce((h,D)=>h+cnt(D,v),0)/(n-1-t);for(const x of rows){if(x===v)break;const M=hm.get(key(a,x))||0;m-=M*x.reduce((q,z,j)=>q*bn(z,v[j]),1);}if(m)hm.set(key(a,v),m);}
}
const H=hist(full);if(H.size!==hm.size||[...H].some(([z,v])=>v!==hm.get(z)))throw Error('hist');
for(let v=0;v<n;v++){const t=c[v],S=new Map(hm),M=hist(ds[v]),W=hist(full.filter((x,i)=>es[v].includes(i)));const z=key(t,full[v][1]);S.set(z,S.get(z)-1);for(let a=0;a<k;a++)vector(x=>{if(x[t])return;let wnext=0;for(let q=C[t];q>=0;q--){x[t]=q;const u=key(a,x),w=(S.get(u)||0)+wnext-(M.get(u)||0);if(w!==(W.get(u)||0))throw Error('wounded');wnext=w;}x[t]=0;});}
}
let st=1234567;function rng(){st^=st<<13;st^=st>>>17;st^=st<<5;return st>>>0;}for(let i=0;i<500;i++){let n=3+rng()%8,c=Array.from({length:n},()=>rng()%4),e=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(rng()%2)e.push([a,b]);check(n,c,e);}
console.log('500 graph/color configurations checked, parent profiles and wounded buckets exactly matched');
```
