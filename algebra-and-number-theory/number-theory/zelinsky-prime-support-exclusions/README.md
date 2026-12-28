# Exact restricted-sector exclusions for Zelinsky's conjecture

Source: Mittal–Newton arXiv:2612.40701v1 (Theorems 1.2–1.3; Lemmas 2.2, 3.1, 3.3, 3.5). Prior baseline all omega<=8, plus even N; not a full resolution. Zelinsky original Conj.1, JIS article 26.4.3, arXiv:2005.12115v5.

## Theorem
A counterexample with at most eleven distinct prime divisors must be divisible by 3. A counterexample with exactly nine primes must begin with 3,5 or 3,7 in its ordered support. No claim of closure on those two sectors. Proof is a finite exhaustive computation restricted by source necessary conditions, not an unconditional hand-proof.

The upper bound for p1>=7 follows from the exact product of first fourteen prime ratios p/(p-1) starting at 7 being <2; this independently rules out such supports for omega<=14. For p1=5, all k=9,10,11 sectors exhausted. For k9 p1=3 p2>=11, p2<32 by envelope, all primes 11,13,17,19,23,29,31 exhausted.

## Tail monotonic proof
For an ordered prefix product P, B=2phi(P), A=B-P, and gap g=R-2phi(R), proper prefixes satisfy A>0 on the small-gap candidate sectors. For a proper prefix with r unassigned primes, Bernoulli on abundancy gives first tail prime x<rB/A. The source deletion bound requires sum(t_i)+(p_j-1)t_j>g for all j, t_i=R/p_i^(a_i+1)<=1/2. With two tail primes x<q, (Ax-B)(Aq-B)=F=BP-Ag and (Ax-B)^2<F. q(x)=(B+F/(Ax-B))/A decreases. R(x)=Pxq(x) decreases, derivative sign from B((Ax-B)^2-F)<0. Thus on a slab l<=x<=h, exact R bounds are ceil(Phq(h)) <=R<=floor(Plq(l)); exact q bounds similarly. For prefix prime p, E_p(R) is least e>=2 with p^e>=2R; sum of R/p^E plus min of (p-1)R/p^E is piecewise increasing between exponent jumps, maximum on slab at Rhi or integers (p^e-1)/2. Tail t_x bounded above by min(1/2,Rhi/xlo^e,P qhi/xlo^(e-1)), with e=minimal power exponent from upper x and lower R. Analogously q. When the sum of upper bounds <=g the strict deletion requirement fails. Otherwise split or check exact residual divisibility/factorization. All computations use exact integers or outward bounds, not floating estimates.

The main checker uses fixed-point outward enclosure and binary slabs, second uses exact unrounded rationals, ternary slabs and a quotient formulation. Both complete k<=11 five-prime sectors and k9 second-prime>=11; no surviving candidate or unknown branch. The second checker certifies coverage by rootX=excluded+scans. Its k11 census: 162854 depth-9 prefixes,162784 tail roots,291138974474 odd x positions;291138033057 excluded,941417 exact quotient tests. The k9 second-prime 11 sector has 66682559 positions, 65243145 excluded, 1439414 exact quotient tests.

The (3,7) and (3,5) sectors at k=9 remain open. Priority of the newly exhausted sectors remains provisional; source identities and deletion conditions explicitly credited. No external acceptance claimed.

## References and verification
- [Zelinsky, JIS Article 26.4.3](https://cs.uwaterloo.ca/journals/JIS/VOL29/Zelinsky/zel14.html), Conjecture 1.
- [Mittal–Newton, arXiv:2612.40701](https://arxiv.org/abs/2612.40701) and [their proof archive](https://github.com/Arnav-M10/conjectures/tree/473808c27e8564944475798594709a48878319a5), cover through eight distinct primes. Our restricted exclusions build on their source necessary conditions and are not a claim of a new proof of their result.
- Zelinsky's [small prime factors](https://math.colgate.edu/~integers/x13/x13.pdf) and [reciprocal sum](https://arxiv.org/abs/2402.14234) work concern related prime-support bounds. [Trureturing's density work](https://www.trureturing.org/research/zelinsky-2026-conjectures-11-13-15/) concerns other conjectures.

A targeted public search by source IDs, prime-support conditions, title, author, GitHub, Hexagon and Zenodo did not locate a new complete nine-prime solution or the same restricted exclusions. Priority remains provisional. Node.js source and exact result logs are supplied. These are finite exact computation theorems with two independent implementations, not Lean formalizations.
