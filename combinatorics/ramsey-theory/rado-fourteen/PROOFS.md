# Proofs and scope

Write c(a,b,-c) for the least number of colours of all strictly positive integers avoiding monochromatic ax+by=cz. Repetitions are permitted. A triple is non-Rado if it has no nonempty zero subsum. This work concerns the one-equation and small coefficient problems in [Tanaka, §9](https://hexagonmath.org/pdf/2612.00973v1#page=28), not Rado boundedness in four variables.

## 1. Exact result: c(2,7,-14)=5

For the upper bound, colour a positive integer by the unordered pair {u,-u} of nonzero residues of its 11-adic unit part u. This gives five colours. In a monochromatic solution, divide 2x+7y-14z=0 by the smallest 11-adic valuation of x,y,z and reduce modulo 11. The nonempty set of minimum-valuation terms would produce an independently signed subsum of (2,7,14) equal to zero modulo 11. This is impossible: the singleton magnitudes are 2,7,14; the pair sums and absolute differences are 9,5,16,12,21,7; the signed three-term absolute values are 23,19,9,5. None is a multiple of 11.

For the lower bound, use [Tanaka, Proposition 5.1(a,c)](https://hexagonmath.org/pdf/2612.00973v1#page=16) with a=2,b=7,c=14 and four colours. Precisely, if a positive avoiding colouring existed, some dilation would avoid every augmented solution on every prespecified finite prefix. In an augmented solution x,y are allowed to be zero, z is strictly positive, and only the positive entries must share a colour. This is the Hales–Jewett colour-focusing step, not an assertion that the same finite positive Ramsey bound has been proved. A finite set V of vertices supports a forbidden edge for every distinct set of positive terms in such an augmented solution contained in V. An edge containing a previously forbidden two-element edge can be dropped.

The attached pure-RUP trace and dependency-free verifier exclude four colours. Two literal generators enumerate candidates by (x,y) and by (x,z) separately. The Boolean variables index the possible colours of the vertices. Each vertex is required to have at least one colour and each forbidden edge cannot have all its vertices marked with the same colour. This is equisatisfiable with the colouring problem even without explicit at-most-one clauses: choose any marked colour at each vertex. A RUP addition is valid when its negation, joined to earlier clauses, yields contradiction by Boolean unit propagation. The independent replay validates each retained addition, culminating in the empty clause. No external SAT solver is trusted by the replay.

The exact smooth-prefix cutoff is 294 when V contains the integers with no prime factors outside {2,3,5,7}: 81 vertices, 629 irredundant edges, and 2,597 initial clauses. The explicit witness at the preceding smooth prefix 288 checks every solution, and monotonicity makes the cutoff sharp *in this smooth-prefix model*. The exact augmented interval cutoff is **140**: the literal 139 witness passes and the 140 proof starts with 140 vertices, 1,421 irredundant edges, and 5,824 clauses. The distinct 500-cap smooth trace has 104 vertices, 957 edges, and 3,932 initial clauses. The positive-only interval on 840 vertices still has a four-colour avoiding witness; 140 is not a bound for the positive-only Ramsey number.

## 2. Finite angular certificates, upper and lower

For signed primitive (a,b,-c), write its ith coefficient as p^alpha_i s_i with s_i not divisible by p. Put e_i=v_p(x_i). The minimum t of alpha_i+e_i occurs at least twice in any solution; if the third term is high, its gap d is the difference from t. The unit residues u_i modulo q=p^k therefore satisfy

    sum_i s_i p^(alpha_i+e_i-t) u_i = 0 (mod q).

For a periodic valuation witness, with period m, all d>=k contribute zero as a coefficient residue, and can be represented by d in [k,k+m-1] having the same d mod m. The checker enumerates every high position, every d in [0,k+m-1], every common phase t mod m, and every colour-compatible triple of unit residues. No numerical approximations are used. This proves any recorded avoiding map works on all positive integers.

Conversely, fix a triple of valuations and three unit residues satisfying the necessary congruence. Its integer normalization divides each scaled coefficient a_i p^e_i by p^t. The three resulting integer coefficients have gcd 1: at least one is a p-unit, and a common prime different from p would divide every a_i. Thus for any accepted modular assignment u_i the integer equation in the adjustments u_i+q*ell_i is solvable by Bézout. All adjusted units can be made positive by adding an integer vector with all coordinates positive in the kernel of the normalized equation. Such a kernel vector exists because its coefficients have mixed signs. This proves exact realizability of the residue edges. It also shows why the finite tests below apply to arithmetic colorings of actual integers, not merely to a synthetic modular equation.

For the lower certificates allow an arbitrary function f(e,u), with no periodicity, where e is the valuation and u the unit residue. If it is a five-colour avoiding map, discard finitely many layers so that every colour still used recurs at arbitrarily large valuations. In any subsequent finite valuation window, require the ordinary three-term edges justified above. Also add the following pair edges: if two terms have the same adjusted valuation t and their two unit contributions cancel modulo q, their states cannot have a common colour. If they did, choose the remaining term in that recurring colour at valuation high enough to vanish modulo q after normalizing. The three prescribed states are then realizable by the preceding argument, a contradiction. Both edge rules are invariant under shifting the valuation window upward.

The principal finite tail table covers p=2, k<=5; p=3, k<=3; p=5, k<=2; and selected other primes at k=1. Rows in the archive specify the exact window size, vertex and edge counts, and deterministic exhaustive search. Their conclusions are unconditional for maps in the stated class, even nonperiodic maps; they are not exclusions for arbitrary colourings of positive integers.

## 3. Exact threshold six for uniform logarithmic colouring of x+14y=2z

A uniform logarithmic colouring is the residue of floor(log_R n) modulo M, for R>1. A fixed phase offset, if desired, merely rescales the bins and gives the same real/positive-integer criterion below. There is a monochromatic real interior solution, and hence a positive integer solution, if for some integers i,j

    2/R < R^(Mi) + 14 R^(Mj) < 2R.

For the first part take the three open bins with exponents Mi,Mj,0: the interval of the two left-hand terms overlaps (2,2R) exactly under these strict inequalities. For the second part take such an interior solution, scale by arbitrarily large R^(Mh), round y,z to integers, and set x=2z-14y. The bounded rounding errors eventually stay strictly inside the scaled bins.

For 1<R<=21/20 and 2<=M<=5, take the largest X=R^(Mi) at most 8/5. Then X>8/(5R^5)>=6/5 and X<2/R. Choose the smallest Y=14R^(Mj)>2/R-X. It satisfies Y<=R^5(2/R-X). Since

    3R^5 - 5R^4 + 5R - 3 = (R-1)^3(3R^2+4R+3)>0,

we have (R^4-R)/(R^5-1)<3/5, so X+Y<2R. For R>=2 take X=1 and a sufficiently small positive Y, giving both strict inequalities as well. For 21/20<=R<=2, exact rational interval receipts supply a fixed (i,j) on each of the 950 adjacent intervals [n/1000,(n+1)/1000], for each M=2,3,4,5. On each interval the sums of termwise endpoint minima/maxima suffice to establish both strict inequalities throughout. M=1 is immediate.

Finally six are enough with R=659/500. Exactly check R^5>=2, R^7<=7, and R+14/R^11<=2. A monochromatic solution has x/z<2. If its x-bin is above the z-bin (offset at least 6), x/z>R^5, impossible. Otherwise x/z<R. Also y/z<1/7, so its y-bin cannot be at or above the z-bin. Offset -6 would give y/z>1/R^7>=1/7. Thus it has offset at most -12 and y/z<1/R^11. Adding gives x/z+14y/z<2, contradiction. This is separately from Tanaka's dyadic six-colouring, and does not determine the unrestricted five-colour question.

## 4. Finite coefficient table

The table exhausts signed primitive non-Rado coefficient triples of mixed sign and height H<=14, normalised by a<=b with a,b,c positive and the coefficient of z negative. Same-sign triples are trivially avoided using one colour. Each p-adic witness uses §2. For a finite periodic real-bin template, write z in an arbitrary bin, scale its bin to exponent zero, and retain every x- and y-bin offset with both compatible colour and positive contribution smaller than cR. Check all retained pairs with exact rational arithmetic. Truncate negative offsets only when maximal omitted terms provably cannot reach c/R with any retained compatible term or with one another; the positive cutoff is safe when each individual term is already at least cR. The result is a global integer avoiding colouring, not a check only up to a finite integer.

## 5. All valuation periods can be reduced to finite states

For any primitive mixed-sign triple, any specified prime power q=p^k and palette of r colours, existence of an avoiding map f(v_p(n),u_p(n) mod q) is equivalent to existence of one periodic in its valuation argument. In fact there is an exact finite directed-graph criterion.

Use the recurring-tail argument of §2. Put D=(k-1)+max_i alpha_i-min_i alpha_i. Every unsimplified triple constraint with weighted gap d<k has valuation diameter at most D. Every d>=k constraint is already forbidden by a local pair edge, whose diameter is at most max_i alpha_i-min_i alpha_i<=D. Give the sequence of layer maps alphabet A=[r]^(phi(q)). An allowed block of D+1 layers is defined by the exact ordinary hyperedges of gap below k and all the cancellation pair edges, at every position in that block. These constraints do not depend on the starting valuation.

Make a directed graph on length-D words from A, with an edge whenever the word of D+1 layers is allowed, and use the standard prefix/suffix overlap (D=0 uses a single vertex and the allowed layers as loops). Any infinite avoiding map gives a legal tail and hence an infinite path. A finite directed graph has an infinite path iff it has a directed cycle. Repeating the cycle gives a legal periodic map, and this map avoids the equation on all positive integers: at low gap use its triple constraint, and at high gap use the cancellation pair. Thus any saturation of this finite graph is conclusive for that angular resolution. Its least possible period, when feasible, is bounded by the number of vertices, at most r^(phi(q) D) for D>=1. Fixed small periods need not be representative, and this result does not impose any angular model on arbitrary colourings.
