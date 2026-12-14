# Exact reflection-symmetric coin-flipping extremum

For integral polynomials (p) of degree at most seven satisfying (p(x)=p(1-x)) and (0<p(x)<1) for (0<x<1), the maximum coin-flipping degree is **479,956**. Reflection makes the degree automatically at most six. One maximizing polynomial is
[
  p(x)=30t-267t^2+597t^3,qquad t=x(1-x).
]
Its complementary numerator at (n=479955,j=39250) is (-492685733619885701016000). This exact subclass result does not improve the unrestricted known degree-seven lower bound 39,846,051,917 and does not settle Occil's unrestricted extremum or asymptotic constant.

An exhaustive exact normalization yields **172,014** admissible triples, after selecting endpoint value zero by output complementation. Two rational sample meshes with different denominators generate different candidate overcovers (218,501 versus 205,856 candidates) and recover the same admissible count, degree threshold, and witness. Exploratory searches near the existing unrestricted extremal witness did not improve it. Primary references and exact scope are in BASELINE.md.

Run `node verify.mjs` for direct witness certificates and a reproduction of the existing unrestricted witness. Run `node verify.mjs --full` for the two complete integer overcovers; or `node verify.mjs --dual` for a different sample overcover and independent integer Newton certificate on it. The complete census takes longer than the small witness replay.
