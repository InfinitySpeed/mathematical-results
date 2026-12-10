# A finite Hadwiger–Nelson edge bound from repairing two bad edges

**Theorem.** A unit-distance graph in the Euclidean plane with at most 245,590 edges is six-colourable. This increases the previous public finite edge guarantee from 245,510. It does not decide the chromatic number of the entire plane.

The input constants and notation are from O'Neill, Kirkby, Astra, and Fable, [Six colours suffice for every unit-distance graph with at most 10,689 vertices or 245,510 edges](https://charlesponeill.com/maths-releases/hadwiger-nelson/), November 24, 2026. Specifically, use the complete wave of Theorem 3 and the star excess in Proposition 25. The two-conflict repair below replaces their Lemma 20. The published wave and star certificates are unchanged by this theorem.

## Two-conflict repair

Fix an arbitrary six-label assignment to a graph that cannot be properly six-coloured. Let \(X\) be the number of monochromatic edges and \(L=\sum_v L_v\), where \(L_v=1\) if its neighbours see all six labels and \(L_v=0\) otherwise. Any vertex with \(L_v=0\) can be recoloured with a label absent from its entire neighbourhood, making every edge at it proper regardless of its previous label. Also two **nonadjacent** such vertices can be recoloured simultaneously, as they do not change one another's neighbourhood labels.

- \(X=0\) is excluded by hypothesis.
- If \(X=1\), both endpoints of the bad edge have \(L_v=1\); otherwise recolouring that endpoint would solve the instance. Consequently \(X+L\ge3\).
- If \(X=2\), assume \(L=0\). If the two bad edges meet, recolour their shared endpoint. If they are disjoint, write them as \(uv\) and \(wx\). Some pair with one endpoint from each edge is nonadjacent: otherwise the four vertices form a \(K_4\), which is impossible for a unit-distance graph in the Euclidean plane. To see the last fact, two vertices at distance 1 have two common potential neighbours at mutual distance \(\sqrt3\), not 1. Recolour the two chosen nonadjacent endpoints in labels absent from their respective neighbourhoods. In both cases the result is proper, contradiction. Thus \(L\ge1\) and \(X+L\ge3\).
- If \(X\ge3\), the same inequality is automatic.

For a **partial** assignment, let \(Y\) be the number of blank vertices minus the number of edges in an arbitrary forest on the blank vertices, as in the original lemma. If there are any blanks, \(Y\ge1\) because a nonempty forest on \(b\) vertices has at most \(b-1\) edges. If \(Y=0\), there are no blanks and the two-conflict argument applies. Thus in either case

\[
1\le Y+\frac{X+L}{3}.
\]

## Applying the published complete wave

Place a hypothetical counterexample with \(m\) edges randomly into the complete periodic wave. There are no blank vertices. If \(C_v\) counts neighbours sharing \(v\)'s label, then \(\sum_v C_v=2X\). The published Theorem 3 gives \(\mathbb E X\le m p_E\), where
\(p_E=2038573446989/500000000000000000\).
The published Proposition 25 gives \(\mathbb E(C_v-L_v)\ge\beta_E\deg(v)\) at each vertex, with \(\beta_E=8\cdot10^{-9}\).

Taking expectations in the improved repair bound and summing the star bounds gives

\[
1\le\frac{\mathbb E X+\mathbb E L}{3}
=\mathbb E X-\frac13\sum_v \mathbb E(C_v-L_v)
\le m\left(p_E-\frac{2\beta_E}{3}\right).
\]

The coefficient is the exact rational \(6107720340967/1500000000000000000\). Its product with 245,590 is strictly less than 1. Hence no such counterexample exists. The script verify_repair_arithmetic.py checks the exact endpoint and baseline, but the case analysis above is the mathematical proof. It makes no claim to a new Lean formalization.

The same proof allows replacement of the coefficient \(p_V-\beta_V/2\) by \(p_V-2\beta_V/3\) in the published partial-wave point-count certificate. A new point bound requires separate exact re-evaluation of that certificate.

The same endpoint 245,590 also follows with the slightly weaker wave coefficient \(p_E=4077152/10^{12}\), which is the constant in the existing Lean proof (see Appendix B of the source). Thus the numerical inputs need not rely on the stronger unformalized quadrature in Theorem 3. This does not claim the new repair lemma was formalized in Lean.

## Optional tighter exact Fourier check

The full published Fourier/native-box checker also passes with the target \(\beta_E=8031/10^{12}\) on the *same* source rectangles and wave data; the separately recorded exact check is the "passed 8031" line in boost_edge.log. Using the sharper \(p_E\) from the published exact quadrature and this larger \(\beta_E\), the same analytic two-conflict lemma gives 245,592 edges (two beyond the original 245,590 improvement). This additional step may be reproduced by the boost_edge.py script or by directly setting TARGET to \(8031/10^{12}\) in the published cap22_finite_star.py. This additional check is not a Lean replay.
