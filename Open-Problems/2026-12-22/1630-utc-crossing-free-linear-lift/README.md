# Linear-dimensional isolated crossing-free partitions

**Status (2026-12-22):** AI-assisted mathematical proof with reproducible checks, not peer-reviewed.

For general-position isolated k-partitions, k≥6, d≥3, a construction with at most min(k ceil((d+1)/2)−1_{d even}, 2k+6(d−3)) points improves the authors' exponential-size construction k 2^(d−2). The balanced non-singleton minimum is exact; the unrestricted non-singleton class has optimal order Θ(k+d).

- [Full proof](RESULT.md)
- [Prior-work comparison](LITERATURE.md)
- [Verification source and instructions](VERIFICATION.md)

24 primary works screened. The source's surrounded six-line system and stability argument are credited. No solution of k=4,5 or exact unequal-part optimum is claimed. Earlier talk material was not accessible.

Reproduce the finite checks with Node.js (`node check-1.mjs`, etc.). These checks complement the written proofs and are not a substitute for them.
