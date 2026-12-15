# Literature gate: reciprocal-triple-free sets (2026-12-15, 17:30 UTC)

[Erdős–Graham problem 302](https://www.erdosproblems.com/302) asks for the maximum size of A contained in [1,N] with no distinct a,b,c satisfying 1/a=1/b+1/c. The original 1/2 expectation is false: the Cambie construction keeps all integers above N/2 and all odds at most N/4 (asymptotic density 5/8). Allowing repeated denominators changes the problem and is excluded.

- [Howe, Huffman, Kohlmeyer and Kruer, Explicit Removal Estimate](https://aixiv.online/abs/2611.02282): claims existence of the limiting density with explicit computable enclosures. No new limit-existence result is targeted.
- [Koch, Dec 12 preprint and supplements](https://zenodo.org/records/25133152): claims limiting density >0.625481675466, and finite-range >0.680057605 for 2^30 <= N < 2^406; methods include adding odd candidates and controlling conflicts. Do not equate finite range with asymptotic. The claims are not independently peer-reviewed here.
- [Smooth blocks and isolated triples, Nov 23](https://aixiv.online/abs/2611.02605): computer-assisted upper 0.830311602828140, with weaker Lean-certified upper 0.844641943930542. [Khanukov code](https://github.com/khanukov/erdos302) contains earlier finite certificates. The exact limiting constant and sharper bounds remain open.
- [Dec 3 sublinear extension](https://aixiv.online/abs/2612.01309) adds a selected family of even candidates to Cambie via number theory. No novelty is claimed for the idea of trying evens or for eventual sublinear gains.

Target: a deterministic exact finite optimization rule for completing the Cambie construction in one fixed lower residue class, and explicit verification of the rule, rather than a potentially misleading density improvement claim. Search terms included reciprocal-sum-free, unit-fraction triple, Cambie even candidates, and fixed 2-adic residue. The located public baselines do not supply a priority guarantee for the scoped optimization.

[Result](RESULT.md) · [Verification](verification/verify.js)
