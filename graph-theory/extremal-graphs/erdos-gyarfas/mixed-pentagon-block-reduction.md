# Gluing the three pentagon-component types

This is an all-order structural reduction for Erdős–Gyárfás. It does not assert that every graph admits a packing of these blocks or that the remaining signed obstructions are impossible.

Consider vertex-disjoint induced blocks made of cubic vertices in a simple power-of-two-cycle-free graph. Blocks can be pentagons $P$, the $(2,3,3)$-theta $T$, or the seven-vertex three-pentagon block $Z$ (a triangle with each vertex joined by a two-edge path to one common centre). [Fang, Theorem 9.3](https://hexagonmath.org/pdf/2612.01080v1#page=20) gives these types for the pentagon components of a triangle-free cubic graph avoiding $C_4,C_8$. The claims below apply to the specified induced blocks regardless of whether they are maximal pentagon components. Contract the blocks, discarding outside vertices, and retain all interblock edges, allowing parallel edges. A port is a degree-two vertex within its block, so it has at most one exterior edge. A quotient cycle visits a block once and uses two distinct ports. We also allow a parallel pair as a quotient cycle of length 2.

## 1. Exact transfer for power-of-two quotient lengths

The internal path-length sets for pairs of ports are:
\[
P:\{1,4\},\{2,3\},\qquad
T:\{1,4,5\},\{2,3,5,6\},\{2,4,5\},\{3,4,6\},\qquad
Z:\{2,3,4,5,6\}.
\]
For $T$, label the middle of the short arm $x$, and the ordered interiors of the two long arms $a,b$ and $c,d$, from the same branch vertex. Then within one long arm the set is $\{1,4,5\}$; from $x$ to any long-arm port it is $\{2,3,5,6\}$; between the long arms it is $\{2,4,5\}$ for ports on the same side, and $\{3,4,6\}$ otherwise. These follow by listing routes through the two branch vertices. For $Z$ the port symmetry and the paths through the centre and outer triangle give the stated set, as in Fang Corollary 9.4. With all cubic ports, the possible lift lengths equal the quotient length plus the sum of these local sets; choices in different blocks are independent.

Call the sets containing $\{1,4\}$ type A and those containing $\{2,3\}$ type B, and write C and D for the two remaining theta sets $\{2,4,5\}$ and $\{3,4,6\}$. For a cycle of length $r=2^k$, $k\ge1$:

* All A lifts to $2r$.
* At least two non-A turns lift to $4r$: each sum of two non-A sets contains three consecutive integers including 6. Adding any other set preserves an interval containing three times the number of terms, because its successive gaps are at most 3 and its minimum and maximum bracket 3. Thus there is a lift with internal length $3r$.
* Exactly one B and all remaining turns A lift to $4r$: take $s\in\{2,3\}$ congruent to $2r+1\bmod3$, then choose the long arc at $(2r+1-s)/3$ of the $r-1$ A blocks. The required residue is 0 or 2 since $r$ is dyadic; the number of long arcs is within range. (For $r=2$, the choice is $s=2$ and one long arc.)
* Exactly one C, or exactly one D, with all other turns A has a lift to $4r$ by the same rule unless C is missing residue 0 ($r\equiv1\bmod3$), or D is missing residue 2 ($r\equiv2\bmod3$), respectively.

For (rge4), even these two exceptions disappear if **any** A turn is a theta turn, because that turn can be upgraded from 4 to 5. In the C exception take special length 2 and (i=(2r-2)/3) long A turns, including the upgraded theta; in the D exception take special length 4 and (i=(2r-4)/3) long A turns, again including the upgraded theta (the smallest (rge4) in this residue is 8). These are integers between 1 and (r-1). Thus a failure for (rge4) requires **one theta and (r-1) single pentagons**, with the stated port types. Both patterns really can fail as arithmetic spectra when every A comes from a pentagon. With exactly those sets the shortest lift is greater than $2r$, the longest is less than $8r$, and the modular obstruction forbids $4r$. No existence claim about a graph realizing all these conditions follows from this table.

## 2. A reduction that also handles parallel edges

For a quotient parallel pair the only possible failure of the transfer is one A turn and one D turn (the r=2 case above); the D turn must be on a theta. Three parallel edges are impossible: if one block is P, all three port pairs on that side would have to be adjacent, impossible on a pentagon; if both blocks are theta, each of the two three-port sets contains at most one A pair, which cannot account for all three pairs. No edge in a parallel pair can touch Z. Thus simplification of the quotient of a spanning packing leaves minimum degree at least three: a P or T vertex has degree five before simplification, can lose at most two, and a Z vertex has degree three, losing none.

Consequently, in a minimum-order counterexample with a spanning packing by P, T, Z, the smaller simple quotient must have a dyadic cycle, and **every** such cycle consists of one T and the rest P in exactly one of the exceptions in Section 1. In particular a spanning packing by T and Z alone is impossible, as is a spanning packing by P and Z alone. Retaining arbitrary induced blocks is allowed: if a subgraph of their simple quotient has minimum degree at least three and its dyadic cycles avoid those patterns, the same smaller-counterexample conclusion holds. This is not a classification of all cubic graphs, because the pentagon components need not span.

## 3. A signed consistency reduction and a numerical bound

In a theta keep the short-arm port and both ports of one long arm, deleting its two other incident quotient half-edges. All turns at such a theta then have type A or B. For $P$ and $Z$ keep every port. If this selection is consistent across each edge (either both ports are kept or neither), the retained graph for a **spanning** packing has minimum degree at least three, and all its dyadic cycles would lift. Parallel pairs would give dyadic cycles of length two and so cannot remain. The retained quotient would therefore be a smaller counterexample.

This consistency condition is an exact signed-graph test: one Boolean value chooses a long arm at each theta, each optional–optional edge makes two literal values equal, and each required–optional edge fixes one literal. In particular any smallest unrestricted counterexample with a spanning packing of these blocks must exhibit either a cycle of inconsistent parity in this system or two conflicting demands in one component. This does not claim that those signed obstructions themselves force a dyadic cycle.

There is also a quantitative restriction even without a spanning packing. Write $p$ for the number of packed $P$ blocks and $z$ for the number of packed $Z$ blocks. Keep only the $P,Z$ blocks in the quotient. By Section 1 their quotient is simple and power-free, hence 2-degenerate if $G$ is a smallest unrestricted counterexample. There are $5p+3z$ original exterior incidences at these blocks. For $p+z\ge19$ the [dense 2-degenerate lemma](order-41-certified-slices/dense-degenerate-edge-cap/README.md) bounds twice the number staying within the retained quotient by $4(p+z)-20$. Thus at least $p-z+20$ incidences go outside the retained blocks. If a packing by $P,T,Z$ spans and contains $q$ theta blocks, this gives $5q\ge p-z+20$. Also the $Z$-only quotient is a forest: every ordinary cycle of length $r\ge2$ would lift to all lengths from $3r$ to $7r$, containing a power of two (the pure $Z$ observation is Fang's).

## Relation to the earlier research branch

The full mixed-block lift table, exceptional turns, and the compatible-three-port idea were already explored in [batch 68, tests 11–14](https://github.com/InfinitySpeed/mathematical-results/blob/f40967d697453e54aa2e64f607dcd7816d3ef57b/Fifteen-Open-Problems/batches/68-erdos-gyarfas-closure-dossier/TWENTY-TESTS.md). This file brings those reductions onto main, spells out the simple-quotient reduction and the signed consistency test, and replaces the elementary additive constant 6 in the good-block edge estimate by 20 using the later dense-degenerate lemma. It is not a new priority claim for the lift table.

## Verification and scope

The internal path sets were checked by literal DFS on all 23 port pairs. Separate dynamic programming on the four reduced length sets checked all compositions of the powers $r=2,4,8,16,32,64$: exactly the two stated alternating single-exception patterns (one for each exponent parity) missed a power for their respective exponent, with all other compositions lifting. The proof above is analytic for all orders. The hypotheses do not cover graphs without these blocks, disconnected residuals outside a spanning packing, or the possibility of the explicitly described signed obstruction.
