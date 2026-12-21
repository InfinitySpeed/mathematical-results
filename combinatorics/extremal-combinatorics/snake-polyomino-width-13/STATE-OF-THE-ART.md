# Dated literature gate: 2026-12-13 00:30 UTC

**Correction (21 December 2026):** The original search below missed [Lyons’s November result](https://github.com/Cameron-Lyons/formal-math-lab/commit/9a4297785bca26287a0f82c59af5f640f642b89b), which covers the very same width and all positive lengths. Do not treat this dated note as current.


Target: exact maximum T(13,n) of vertices of an induced path in P_13 × P_n, for every positive integer n. The path can start and end anywhere; no monotonicity or corner requirement. Broader all-rectangle problem remains open.

- Alexandre Blondin Massé and Alain Goupil, [Snake Polyominoes of Maximal Area in a Rectangle](https://arxiv.org/abs/2606.13155): exact formulas for heights 1–5 and explicit general question in the introduction. [OEIS A360917](https://oeis.org/A360917) gives initial exact grid values and cites this work. It is not a substitute for a width-13 proof.
- Tong Niu, [The maximum area of a snake polyomino in a 12 × n rectangle](https://arxiv.org/html/2611.26640v1): Theorems 1 and 2 give all lengths for heights through 12 (including the narrower widths 6–11), not height 13. Section 2 establishes an exact path frontier, Section 3 an entrywise max-plus bound, Section 4 a pumping certificate. Section 8 identifies height 13 as a next computational target, recommends a compiled closure, and makes no claim on the diagonal. Appendix small tests reveal a necessary terminal sink for paths whose last column has no open endpoint.
- Searches for T(13,n), “height 13 snake polyomino” and alternative induced-path terminology did not locate a current all-n width-13 result. The recent finite table is a control; reproducing heights through 12 is not progress. A new exact finite value beyond published table, or an exact eventual formula with verified upper and lower certificates, would advance this selected case.
