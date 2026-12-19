# Exact weighted-clique obstruction frontier near the orange region

This is a scoped result on the obstruction model in [Mawhinney, §7 and Question 9.4](https://arxiv.org/html/2610.20648v1#S9). It does not answer the connectivity question outside the obstruction region.

For the closed weighted degree pair (a,b), with a>1/2 and b>3/5, exactly one template, up to relabeling, can occur: a triangle with three distinct subdivided spokes from a hub to the three triangle vertices. The exact upper frontier is b=(7−9a)/4 for 1/2<a<23/45, and no template enters the strict quadrant with a≥23/45. Up to relabeling, the maximizers have exactly the weight pattern already used in Mawhinney's Example 7.4. The contribution is exhaustiveness and equality rigidity, not the existing examples or the full connectivity conjecture. The statement also holds for real weights.

[Baseline](STATE-OF-THE-ART.md) · [Proof and certificate interpretation](RESULT.md) · [Four rounds](hypotheses.md) · [Exact certificates](certificates.json)

Replay: `node verify.js`. No dependencies beyond Node.js; exact arithmetic in the dual checks.