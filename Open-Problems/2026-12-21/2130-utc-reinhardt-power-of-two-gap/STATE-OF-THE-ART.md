# Quantifying the strict Reinhardt gap at powers of two

Literature gate, 2026-12-21 21:30 UTC occurrence. No experiments have yet been reported.

For convex planar polygons with at most n vertices and diameter at most one, let L_n be the maximum perimeter and U_n=2n sin(pi/(2n)). The target is an explicit unconditional positive lower bound on U_n-L_n for n=2^s (particularly n=128), alongside the open problem of determining L_128. A sharper quantified upper bound is distinct from an improved construction, and does not settle L_128.

- Reinhardt (1922), as discussed in [Mossinghoff's survey](https://doi.org/10.1007/s00454-006-1217-3) and [Bingane](https://arxiv.org/abs/2106.11831): the universal bound is attained if n has an odd divisor >1, not at powers of two. This qualitative obstruction is not new.
- [Mulansky–Potschka, Mathematical Programming](https://doi.org/10.1007/s10107-025-02244-x), zonogon reconstruction and multiprecision enumeration; the authors' corrected n=128 deficit is approximately 5.089e-42, superseded below.
- [Guo–Luo, arXiv:2608.08001v2](https://arxiv.org/abs/2608.08001v2) §§2–8 and Appendices: near-regular difference-body stability, signed closure residual filtering, exhaustive optimality/uniqueness claims for n=16,32,64, not 128. Their stability and closure setup are prior, not a purported discovery here.
- [Petkov, hexagon:2612.02975v1](https://hexagonmath.org/2612.02975v1), theorem and integer appendix: rational 128-gon with deficit below 3.942892261996575e-44; exact maximum explicitly open. This primary certificate is the current construction benchmark located by the gate. Searches included “Reinhardt deficit”, “cyclotomic norm/sign sums”, “small 128-gon”, “zonogon” and the author’s adjacent work. No post-Petkov solution or all-power-of-two explicit bound in the exact form targeted here located; this is not a priority guarantee.

Targets for this occurrence: prove an explicit global stability-to-cyclotomic separation, test sharp constants and degeneracies, and compare the resulting bracket to recent sources. A universal improvement in the geometric construction would require a separately verified polygon. This is unrelated to the Brouwer, Erdős–Gyárfás and six-record projects.
