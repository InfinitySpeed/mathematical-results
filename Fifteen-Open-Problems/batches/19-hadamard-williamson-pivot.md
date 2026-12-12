# Exact characteristic-223 Williamson completion at length 669

Scope: method for the Williamson ansatz for order 2676. No Hadamard matrix of this order constructed, no benchmarking or speedup claim.

Given three of the four normalized symmetric ±1 sequence polynomials A,B,C modulo x^669−1 and the fourth's proposed 3-compression (u,v,v), put V=−(A²+B²+C²) in R=F223[x]/(x^669−1). In this ring the Williamson autocorrelation relation is D²=V: symmetry identifies each polynomial with its reciprocal and 4·669=0 modulo 223. Let w=39, a primitive cube root of unity modulo 223. Then x^669−1=(x−1)^223(x−w)^223(x−w²)^223 by Frobenius. Prescribe d_1=u+2v and d_w=d_(w²)=u−v. A pivot with u≠v can always be chosen: ∑((u_i−v_i)/2)²=669, and if at least two were zero, 669 would be a sum of two squares, impossible modulo 3 and then modulo 9. Also |u+2v|≤51 for each row by the real frequency-zero energy ∑_i(u_i+2v_i)²=2676, and it is odd. Likewise |u−v|≤50, since it is even and ∑_i(u_i−v_i)²=2676. Thus all three prescribed pivot residues are nonzero.

Uniqueness: for two square roots of V with prescribed residues, (D−D′)(D+D′)=0 in each of the three local components. D+D′ is a unit in each component since its residue is 2d_r≠0. Hence D=D′ in all components, and in R by CRT. Coefficient-wise equality modulo 223 implies equality of the actual ±1 sequences. For such a unit right-hand side, without prescribing root values at most four symmetric roots are possible because each component has two signs and reciprocal symmetry links the choices at w,w².

Direct algorithm: define e_r=(1/3)∑_{k=0}² (x^223/r)^k in R. Reduction to the component at s sets x^223=s^223=s, so these are the CRT idempotents. With D0=∑_r d_r e_r, check V(r)=d_r² for all r. Since p-th powering kills all nilpotent terms, V^223=D0². Then **D=V^112 D0^(−1)** gives the desired square root; D²=V^224/D0²=V and its residue is (d_r²)^112/d_r=d_r^223=d_r. Read the coefficients as ±1 only if all coefficients are 1 or 222; check the normalization, symmetry, full integral periodic autocorrelation sum, and exact compression. The integral check is necessary because the ring only certifies a congruence. This gives an independent modular compatibility certificate or a deterministic candidate construction from A,B,C. It does not newly remove a block from existing Williamson solvers: the [classical odd Williamson product theorem](https://cs.uwaterloo.ca/~cbright/reports/willeven.pdf) already gives D[j]=−A[j]B[j]C[j] for j≠0 in the normalized setting. No practical simplification or speedup over pointwise completion is claimed.

Equivalent low-level replay using truncated series: in each component write V(r+t)=∑v_i t^i and D(r+t)=∑d_i t^i modulo t^223, choose d_0 from the profile, then solve successively d_i=(v_i−∑_{j=1}^{i−1}d_j d_{i−j})/(2d_0), for 1≤i≤222, and combine by CRT.

Tested: deterministic synthetic signed symmetric sequences at the full target length 669. Generated 12; one had a zero residue and was inapplicable; all 11 applicable roots were recovered coefficient-by-coefficient from V=D² with their prescribed residues, and negating the prescribed residues recovered the negative sequence in all 11. These are unit tests, not actual Williamson solutions. V8 replay:

```js
function run() {
 const p=223,n=669, mod=x=>(x%p+p)%p;
 const cp=(a,b)=>{let o=new Float64Array(n);for(let i=0;i<n;i++)if(a[i])for(let j=0;j<n;j++)if(b[j]){let k=i+j;if(k>=n)k-=n;o[k]+=a[i]*b[j]}return Array.from(o,mod)};
 const pow=(a,k)=>{let r=Array(n).fill(0);r[0]=1;while(k){if(k&1)r=cp(r,a);k>>=1;if(k)a=cp(a,a);}return r};
 const powf=(a,k)=>{let r=1;while(k){if(k&1)r=mod(r*a);k>>=1;a=mod(a*a);}return r};
 const w=Array.from({length:p-2},(_,i)=>i+2).find(a=>powf(a,3)===1);
 const evalAt=(a,r)=>a.reduceRight((s,c)=>mod(c+r*s),0);
 const recover=(v,values)=>{
  const e=Array(n).fill(0); for(let k=0;k<3;k++) for(let i=0;i<3;i++){let r=powf(w,i);e[k*p]=mod(e[k*p]+powf(3,p-2)*powf(values[i],p-2)*powf(r,(3-k)%3));}
  return cp(pow(v,(p+1)/2),e);
 };
 let state=66;const rng=()=>{state=(1664525*state+1013904223)>>>0;return state>>>31};
 let yes=0;for(let i=0;i<12;i++){
 let d=Array(n).fill(0);d[0]=1;for(let j=1;j<=334;j++)d[j]=d[n-j]=rng()?1:p-1;
 const vals=[1,w,w*w%p].map(r=>evalAt(d,r));if(vals.some(x=>x===0))continue;
 const v=cp(d,d);
 const ans=recover(v,vals);
 if(ans.some((x,j)=>x!==d[j]))throw Error("recovery");
 let neg=recover(v,vals.map(x=>mod(-x)));if(neg.some((x,j)=>x!==mod(-d[j])))throw Error("signflip");
 yes++;
 }return {w,yes};
}
console.log(run());
```

Profile check: rebuilding the previous 8414 three-compression profiles gave 7742 with no b_i=0, 672 with precisely one, and no profiles with more than one. Therefore the separate mod-3 rigidity theorem (three periodic autocorrelations agree mod 3 ⇒ fourth is 223-periodic) prohibits this triply-congruent *template* entirely on 7742/8414 profiles; remaining profiles may or may not have such a lift. Do not mistake this for exclusion of these profiles for unrestricted Williamson.

Further context: [the earlier Williamson-restricted audit and citations](07-hadamard-and-spheres.md).

## Independent characteristic-3 completion

For a pivot b≠0 with known 3-compression (u,v,v), even modulo 3 at most one ±1 sequence with these prescribed integer sums can realize the prescribed autocorrelation polynomial. The group ring factors as F3[x]/((x−1)^3 Φ223(x)^3), with Φ223 irreducible since 3 is primitive mod 223 (3^111=−1, 3^74=183, 3^6=60 mod 223; none is 1). If Φ223 divides D, reduction of D by x^223−1 sums its triple of signs on each residue mod 223 and all 223 resulting sums must be congruent mod 3. Constant zero makes all triples monochromatic and D 223-periodic, contrary to b≠0. A nonzero constant makes every triple's actual sum equal to the same ±1, so D(1)=±223, contrary to |D(1)|≤51. Hence D is a unit modulo Φ223³. For any two candidate signed roots of the same V, the product (D−E)(D+E)=0 in that local ring implies D≡E or D≡−E modulo Φ223³, because one of the two factors must be a unit as D and E are nonzero in the residue field.

Characteristic 3 gives Φ223³=Φ223(x³)=∑_{j=0}^{222}x^(3j). Thus in the plus case D−E has a constant coefficient on each of the three residue classes modulo 3; matching compressed sums force all three constants zero (223 nonzero mod 3), and D=E exactly. In the minus case D+E has constant coefficient on each class. If this constant is zero, every pair of ±1 entries in that class is opposite, and its common integer sum would have to be zero, impossible for an odd class size. Otherwise the pairs must all have sum ±2 with uniform sign, and the class sum must be ±223, contradicting |u|,|v|<223 (use the known energy bounds on u+2v and u−v). Therefore the minus case is impossible. A computational alternative is to get the at-most-two roots modulo Φ223 by finite-field square root, lift each root to Φ223³ with Newton Hensel steps, and add (a+bx+cx²)Φ223³ using the three compressed sums modulo 3 to fix a,b,c. Test the complete ±1 sequence and integer PAF. No runtime measured for this separate proof.

