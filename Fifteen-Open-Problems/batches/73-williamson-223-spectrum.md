# Length-669 Williamson: primitive-factor spectral collisions
This is a scoped necessary condition, not a Hadamard construction or the exclusion of every length-669 Williamson quadruple. Public status checked on 12 December: the Bounds Ledger's December 11 snapshot lists 2676 as the first open candidate (<https://u00dxk2.github.io/bounds-ledger/c/23a.html>); the primary survey is Egan–Kotsireas–London–Ó Catháin (<https://arxiv.org/abs/2610.27175>). For the classical product theorem used below, see Bright, Theorem 1 (<https://cs.uwaterloo.ca/~cbright/reports/williamson-product-theorem.pdf>).

**Theorem.** For any symmetric Williamson quadruple of length 669, the four primitive-factor autocorrelation values defined below have at least three different values, and no pair of them sums to zero. This excludes patterns of equal values 3+1, 2+2, and 4 even for the finite-field projection, not merely for exact full autocorrelations.

**Setup.** Put p=223, n=3p, and normalize all four sequences to have first coefficient +1 by multiplying rows by signs. For a row X, set W_X(j)=X_j+X_(j+p)+X_(j+2p) for 0≤j<p, and S_X(t)=sum_j W_X(j)t^j reduced modulo 3. Let K=F3[t]/(Phi_p(t)), and Y_X its image in K. The projected autocorrelation is Y_X^2, because inversion fixes S_X. The complete Williamson identity projects to sum_X Y_X^2=0. Modular powers 3^(222/2), 3^(222/3), and 3^(222/37) modulo p are 222,183,60, none equal to 1, so ord_p(3)=222 and K is F_(3^222). Inversion is Frobenius^111, so all Y_X lie in F_(3^111), where −1 is nonsquare.

**Zero criterion.** If Y_X=0, S_X is a scalar multiple of Phi_p because its degree is at most p−1. If its scalar is nonzero then all integer W_X(j) take the same value +1 or −1: each integer sum is one of −3,−1,1,3. That would give full row sum ±p, impossible because evaluation at 1 gives sum of squared row sums 12p<p². Thus Y_X=0 implies every fiber is monochromatic (W_X(j)=±3). Also the combined PAF at shift p is 0, and a single triple column contributes 3 if monochromatic and −1 otherwise, so exactly p of the 4p fibers are monochromatic. Consequently at most one Y_X=0.

**Opposite pair and pattern 2+2.** If Y_A²+Y_B²=0, anisotropy of the binary sum of squares in F_(3^111) gives Y_A=Y_B=0, impossible. If A,B and C,D are each equal-square pairs, then 2(Y_A²+Y_C²)=0, impossible. All-four equality follows as a special case.

**Pattern 3+1.** If Y_A²=Y_B²=Y_C², then Y_D²=0 in characteristic 3. D uses all p monochrome fibers, so A,B,C have only mixed fibers. All corresponding W are ±1 and each row's W uses both signs (otherwise its row sum is ±p and violates 12p<p²). In K an equal square means Y_B=epsilon_B Y_A for epsilon_B=±1, so S_B−epsilon_B S_A is a constant coefficient vector. An affine translation of {−1,+1} in F3 stays in {−1,+1} only when the translation is zero. Thus W_B=epsilon_B W_A as integer vectors, likewise for C. Let e=W_A(0)=±1 and s=sum W_A. Each mixed fiber has triple product minus its compressed sign. The normalized Williamson pointwise product is +1 at index 0 and −1 at every other index by symmetry and the product theorem. Thus the product of all four rows over each fiber equals −1 for j≠0 and +1 for j=0. Since D is monochrome, its sign on each fiber j≠0 is epsilon_B epsilon_C W_A(j), and its sign on fiber 0 is the negative of that expression. The row sum of D is therefore 3 epsilon_B epsilon_C(s−2e). The four row-sum squares give 3s²+9(s−2e)²=12p. This is equivalent to s²−3es+3−p=0, discriminant 4p−3=889, strictly between 29² and 30². Impossible.

Scope extension: the 3+1 argument works at n=3p for any prime p>12 where 3 is primitive and 4p−3 is nonsquare, with no restriction p mod4. The opposite-pair exclusion additionally uses p≡3 mod4. This formulation is deliberately distinct from the known exact PAF constraints, prior same-PAF-pair result, and the earlier implication that three compressed mod-3 matches force one periodic row.

Numerical replay (modular exponent suite and independent direct row-square exhaustion; arithmetic controls are not structural hypotheses):
```js
const p=223;
function pow(a,e,m){let r=1;for(;e;e>>=1,a=a*a%m)if(e&1)r=r*a%m;return r;}
const powers=[2,3,37].map(d=>pow(3,222/d,p));
if (powers.join()!=='222,183,60'||pow(3,222,p)!==1||pow(3,111,4)!==3)
  throw Error('field control');
let tested=0;
for(const e of [-1,1]) for(let s=-51;s<=51;s+=2) {
  tested++;
  if(3*s*s+9*(s-2*e)**2===12*p) throw Error('square sum');
}
if(tested!==104||!(29**2<4*p-3&&4*p-3<30**2))throw Error('arithmetic');
console.log({powers,tested,discriminant:4*p-3});
```
