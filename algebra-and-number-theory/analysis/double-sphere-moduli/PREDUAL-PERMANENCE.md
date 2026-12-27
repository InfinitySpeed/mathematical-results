# L1 permanence and von Neumann preduals

Suppose a Banach space Y has the exact scalar estimate at every extreme e:
`exists v with ||v-e||=2, ||v||=1, ||y-v||^2+||y-e||^2<=4`
whenever ||y||<=1. Let Z be any Banach space. The same estimate holds at e'=(e,0) in Y direct-sum_1 Z.

Write a=(r y,z), r=1-||z|| in [0,1], ||y||<=1 if r>0. For r=0 use (0,z) as antipode. Otherwise choose v as in the hypothesis and let g=(r v,z). It has norm 1 and distance from e' exactly 1+r+||z||=2. Put d=||y-e||. Then
`||a-g|| <= r sqrt(4-d^2),`
`||a-e'||=||r y-e||+||z|| <= r d+2(1-r).`
The Euclidean triangle inequality gives the square root of the sum of the two squared upper bounds at most 2r+2(1-r)=2. This proves the claim. The argument works for arbitrary (including uncountably indexed) L1 direct sums because every extreme point is supported in one component: if two components have nonzero mass, transfer a small amount of mass between them to obtain a nontrivial midpoint decomposition.

For a von Neumann algebra M, the support partial isometry of an extreme normal functional is minimal, equivalently its initial (and final) projections are minimal. This is the familiar support-minimality characterization (for JBW*-triples see Friedman–Russo, Duke Math. J. 1986; the source arXiv:2612.39683v1 uses their facial structure in §4.5). The central support of a minimal projection is an atomic type-I factor summand B(H): a minimal projection's central support is a central atom, and the corresponding factor containing a minimal projection is type I. Both initial and final projections of the partial isometry lie in this same summand. Thus M_* splits isometrically as C1(H) direct-sum_1 Z, with the extreme functional a rank-one extreme of that summand. The exact scalar estimate follows from Theorem 2 and the permanence argument. If there are no minimal projections, there are no extreme normal functionals and the assertion is vacuous.

Therefore every complex von Neumann predual has a common exact scalar UDSP modulus. It is optimal in every nonvacuous case (take a phase multiple of an extreme; the trace-class sharpness argument and the same triangle/pinching lower bound extend to the extra L1 component). More explicitly, an antipode g=(g1,g2) must satisfy ||g1-e||=1+||g1||, so if s=||g1||>0 then g1/s is an antipode to e, by the common normer for equality. For a=lambda e, pinching gives ||lambda e-g1||>=|lambda+h|+(s-h), and adding ||g2||=1-s yields >=|lambda+h|+1-h>=|lambda+1|. Case s=0 is immediate. The upper argument also applies to real trace-class summands, without scalar-phase optimality asserted there.

This is distinct from merely the DSP already established in the source §4.5. The positive quantitative result does not claim every JBW*-triple predual has the scalar modulus: non-TRO Cartan factors need further analysis.
