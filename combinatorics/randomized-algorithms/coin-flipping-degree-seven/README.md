# Two exact reflection subclasses of the fixed coin-flipping-degree problem

For integral polynomials \(p\) of degree at most seven satisfying \(0<p(x)<1\) for \(0<x<1\):

- If \(p(x)=p(1-x)\), the exact worst fixed toss count is **479,956**. Degree is automatically even, hence at most six. Up to output complementation the unique maximizing polynomial is \(p=30t-267t^2+597t^3\), where \(t=x(1-x)\). Exhaustive census: **172,014** normalized admissible polynomials; three distinct exact overcovers agree and the upper range was independently checked with Newton differences.
- If \(p(x)+p(1-x)=1\), the exact worst count is **28,415,296**. This subclass includes degree-seven polynomials. A maximizing polynomial is \(p=x+(1-2x)t(17-64t+42t^2)\). Exhaustive census: **1,780,934** normalized admissible polynomials. An alternate full mesh and independent Newton numerator checker reproduce the complete threshold; the extremizing witness and one-below failure were also independently checked; no uniqueness claim here.

Neither subclass can contain an unrestricted degree-seven extremizer: the public unrestricted lower bound is **39,846,051,917**, independently reproduced here, and the unrestricted exact value remains open. A separate bounded heuristic search did not improve it.

Run `node verify.mjs` for all three extremizing-witness checks. For the exhaustive certificates run `node verify_classes.mjs invariant` or `node verify_classes.mjs complement`; the latter takes several minutes on a single CPU. An additional complete replay uses `node verify_classes.mjs complement-dual`. Run `node verify.mjs --dual` for the different complete sample mesh and independent Newton/finite-difference upper replay in the invariant class. Literature and scope: BASELINE.md. Methods: PROOF.md and CLASS-CERTIFICATES.md.
