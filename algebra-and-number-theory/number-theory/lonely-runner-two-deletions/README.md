# Lonely Runner: exact two-deletion spectrum

Baseline checked 2026-12-12 UTC, before experiments.

For positive integer speeds S, let L(S)=max over real t of min_{v in S} ||vt||, where ||x|| is distance to the nearest integer. The general Lonely Runner conjecture asks L(S) >= 1/(|S|+1) for every finite set of distinct positive speeds, with no bound on |S|. This pass targets the auxiliary problem of computing L([N] minus {r,s}) exactly, for all 1 <= r < s <= N and N >= 4, and making the result useful for classifying tight two-entry modifications. It does not target adding two arbitrary speeds in the first experiment.

## Public baseline

- [Perarnau–Serra survey, v3](https://arxiv.org/abs/2409.20160): general conjecture, geometric and arithmetic reductions, known special cases.
- [Sungkawichai–Trakulthongchai v3](https://arxiv.org/abs/2604.23906) report computer-assisted proofs up to thirteen runners including the stationary runner; [Allikvere](https://arxiv.org/abs/2609.02604) reports further finite cases. [Independent correction log](https://github.com/munimtechnologies/lonely-runner-16/blob/main/CORRECTION.md) documents additional 16/17-runner claims and status corrections. No finite runner count is used as the frontier of this pass.
- [Zhang v3, §§2.3, 5–6 and Questions 8.1–8.2](https://arxiv.org/html/2608.13599v3) proves full one-entry replacement classification, credits Liu's single-deletion result, gives divisibility and interval-covering tools for two replacements, and identifies the open two-replacement classification (small deleted speed exclusions and an exact bounded census through n=140 and inserted speed <=8n).
- [Davis, single deletion](https://itsdavis.com/solved-conjectures/results/zhang-deletion-values/) gives complete exact single-deletion values and Lean verification, including the remaining large deletions; this is a prior result, not a goal of this pass.
- [mxym, November 26 release](https://github.com/mxym/math/releases/tag/lonely-runner-two-entry-speed-bound-v1.0.0) reports the bound 130(n−1)^2 for two replacements at or below 1/n and classifies removal of 1. Treat as a public computational/analytic claim; do not claim a new polynomial cutoff.
- [Davis, two insertions](https://itsdavis.com/solved-conjectures/results/lonely-runner-two-insertions/) proves a prescribed-interval lower bound with two extra arbitrary speeds on already-tight accelerated families. It does not classify choices of deleted speeds with replacement.
- [Relative spectra](https://arxiv.org/abs/2611.38398) concerns the structure of torus spectra, not an exact formula for the two-deletion family.

Target gate: searches under two deletions, deletion values, two omitted speeds, and replacement classification found exact one-deletion formulae but not a closed two-deletion formula. A new small parametrized list of exact witness times or a provably sharp obstruction for intact insertion is meaningful scoped progress; neither is a solution of the general conjecture or a priority claim.

## Outcomes and reproducibility

Two scoped theorems are established in the [proof](proofs/two-deletions-and-terminal-block.md):

1. Removing any two speeds from [N] gives an **exact** maximum that is the largest of at most seven explicit rational candidates. For N>=5 deleting the two largest uniquely minimizes this maximum. This does not classify the family after arbitrary reinsertion.
2. Starting with n−1 consecutive speeds, replace the largest k by arbitrary integers >=n. If n>=3k and n>=3, these configurations are all **strictly above** the conjectured threshold. A single explicit time interval suffices, even with no upper bound on the new speeds. The proof estimates actual periodic-interval overlap, not just its density. The per-speed step fails at n=3k−1; that is not a counterexample to the conjecture or the theorem outside its range.

The [ledger](https://github.com/InfinitySpeed/mathematical-results/blob/c0c6ad4e17c2b5c6c563264c71db1e684f9712a6/Open-Problems/2026-12-12/0530-utc-lonely-runner-two-deletions/hypotheses.md) records 12 hypotheses and their outcomes over five iterations; 38 were not tested. No mapped upper runner count or unrestricted conjecture result is claimed.

Run `node verification/check.js`: the seven-term formula matches direct coprime-time enumeration for all 5,452 pairs at N=4–32, and its explicit witness is checked for all 287,976 pairs through N=120. Two exact overlap calculations agree and establish the strict inequality in 22,621,636 finite speed cases through n=500, with the remaining speeds covered by proof, not sampling. There are also 499 exact near-boundary checks. These configurations are not independent hypotheses.


Source: [pinned research dossier](https://github.com/InfinitySpeed/mathematical-results/tree/c0c6ad4e17c2b5c6c563264c71db1e684f9712a6/Open-Problems/2026-12-12/0530-utc-lonely-runner-two-deletions).
