# Exact closed-neighbourhood multiple domination

Let `g_k(m,n)` be the minimum size of a vertex set meeting each closed neighbourhood of the Cartesian torus in at least k vertices. For width 5 and k=1,2,3,4, the exact answer is kn if 5 divides n. Otherwise it is kn+1 except when kn≡3 mod 5, in which case it is kn+2, with two small exceptions (k,n)=(1,3),(2,4) where it is kn+1. The ordinary k=1 case is retained as a control, not a novelty claim.

## Prime-degree rigidity, with a complete dimension-two classification

More generally take p=2d+1 prime and d cycle factors of lengths at least 3. Let f be the zero-one indicator of the set. Write A=1+sum(T_i+T_i^{-1}) for the commuting translations plus identity. The area bound |D|≥kN/p is exact if and only if Af=k on every vertex, where N is the torus order. For 0<k<p this happens exactly when all side lengths are divisible by p.

Indeed, reducing coefficients modulo p and applying the freshman's dream for commuting operators gives
A^p f = f+sum(T_i^p f+T_i^{-p}f) mod p.
But Af=k implies A^p f=k p^{p−1}=0 mod p. A sum of p bits is divisible by p only if all those bits are equal. Thus T_i^p f=f for every i. Lift to the p-torus and, for each original side length coprime to p, note that its coordinate acts trivially on f. In the p-torus Fourier basis a nonconstant character can appear only if 1+sum(z_i+z_i^{-1})=0, with all z_i p-th roots. The coefficients in this sum have total p. By the minimal polynomial 1+X+…+X^{p−1} they must be exactly one of each residue. In particular no z_i equals 1, so a coordinate acting trivially would force all nonconstant coefficients to vanish. The resulting constant k/p is not a bit. Conversely the class labels sum i*x_i mod p take all p distinct values on every closed neighbourhood; select any k classes.

At d=2, p=5, the Fourier characters with zero eigenvalue are precisely the nonzero multiples of (1,2) and (1,−2). Therefore f=a(i+2j)+b(i−2j) with real univariate functions (include the constant in either summand). The two arguments vary independently because the coordinate change has nonzero determinant mod 5. If both functions vary there are at least three different sums: a minimum, an intermediate sum obtained by varying one argument, and a maximum obtained by varying both. Hence one summand is constant. Every perfect cover is exactly a set of k parallel residue classes in one of the two orientations, and the number of labelled optimum sets at area equality is 2 binom(5,k).

## Uniform gap above fractional area

For prime degree label count p≥5, slice perpendicular to one axis of length n, so that each slice contains M vertices. Let a_j be its selected count and v_j=a_j−kM/p. The neighbourhood summed excess in the slice is s_j=(p−2)v_j+v_{j−1}+v_{j+1}≥0. Then p sum v_j=sum |s_j|≥(p−4)sum |v_j| by the reverse triangle inequality. If f_0 is the fractional part of kM/p, all v_j avoid the open interval (−f_0,1−f_0) for f_0>0, which implies |v_j| ≥ (1−2f_0)v_j+2f_0(1−f_0). Thus the additive gap above kN/p is at least n times
2(p−4) f_0(1−f_0) / [p−(p−4)(1−2f_0)].
The slice inequality itself works also for composite p≥5. One may maximize over the choice of axis.

## Width-five exact certificate

Represent each column by a five-bit selected mask b. An edge (a,b)→(b,c) is allowed iff each row is covered at least k times by its three within-column positions and the two same-row neighbours. Walks of length n≥3 are exactly valid labelled cyclic sets at that length. The nonnegative edge excess is |a|+3|b|+|c|−5k, summing to 5(|D|−kn). Zero excess is handled by the preceding rigidity theorem.

To decide whether excess 5 is possible, root each nonzero-excess walk at a positive edge, up to simultaneous row rotation. If the edge has weight e, ask for a path from its head to its tail with remaining budget 5−e. The expanded states store this cumulative budget. Reverse reachability discards states unable to reach the exact target. Iteration of the deterministic reachable-subset update until the first repeat checks the entire language, not just initial lengths. For k=1,2,3,4 the eligible anchors are 35,58,34,9, respectively; maximum preperiods are 4,4,5,2 and every period divides 5. The script compares the union to the stated formula through length 81, more than the maximum transient plus a full period; thereafter it follows exactly. An independent bounded slack scan starts at all rotation representatives rather than at exceptional edges.

For the upper bound, the replay lists a witness for every residue and both small exceptions. Every nonexceptional base shares its first and last column with an exact-density five-column pump, so concatenation preserves seam legality and costs k per added column. The certified base lengths cover every n≥3 via the indicated exceptions. We check all 131,072 four-demand mask triples with a separate literal edge test, 622 literal witnesses including repetitions and exceptions, 44 direct closed-walk excess tests, and all 32,768 subsets of C5 □ C3. A separate exact width-five area equality enumeration gives 10,20,20,10 labelled sets at length five, compared with the two orientations.

The all-side-length result concerns area equality, not the exact optimum when multiple dimensions miss divisibility. No priority claim is made.
