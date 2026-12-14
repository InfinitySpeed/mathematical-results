# Literature ledger: continuous robust AND (14 December 2026)

## Exact question
Kretschmer, [Lower Bounding the AND-OR Tree via Symmetrization, v5, §4, Problem 8](https://arxiv.org/html/1907.06731v5#S4), asks for the least total degree of a real polynomial on the full cube such that it is in [0,1/3] if any coordinate is at most 1/3, and in [2/3,1] if all coordinates are at least 2/3. In the first condition other coordinates can be anywhere, including in the middle interval. The asymptotic question in that problem is whether the least degree is O(sqrt(m)), not what the leading coefficient is.

## Public baseline and priority
* Kretschmer, §4 (22 March 2023 version), gives the Omega(sqrt(m)) lower bound by Boolean restriction and the standard OR/AND lower bound. It reports an upper bound O(sqrt(m) c^(log* m)). Section 4.1 adds Huang–Viola's alternate AND–OR lower bound, not a result on the full continuous promise.
* [Høyer–Mosca–de Wolf, §3 and introductory discussion](https://arxiv.org/abs/quant-ph/0304052): standard robust Boolean search assumes every coordinate is on one of the two outer intervals. Kretschmer's footnote 5 distinguishes the full-cube promise. The interleaved amplify/filter construction is prior work, not an invention of this dossier.
* [Egil Bae, Query-Optimal Quantum Minimum Finding from Numerical Estimators, v2 (4 December 2026), §2 and bounded-expectation application](https://arxiv.org/abs/2611.26606) claims optimal order quantum selection with coherent fixed-precision estimators on arbitrary real values, including values inside the gap. This can supply an indirect O(sqrt(m)) route after compiling a coin oracle to a polynomial (sign averaging handles square roots). Thus the old stated upper bound must not be presented as the best possible current implication or the new exponent as a priority claim.
* No identical direct full-cube polynomial recurrence was located in the original article and related-art search. We target a **self-contained classical construction** that can be verified without the quantum minimum-finding theorem, and do not claim priority for the exponent or an exact minimum at each input count.

The chronological branch index was checked for an earlier portfolio entry on this problem; none was found.
