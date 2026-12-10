# Optimization and combinatorics: benchmark comparisons

The table documents results for twenty benchmark instances or mathematical bounds, including sixteen vehicle-routing instances. Each listed result has a checked comparison and linked evidence. Smaller is better for costs, block counts and code sizes; larger is better for certified lower bounds. Each dossier identifies the checked public comparator and supplies a certificate or proof.

[Browse by topic](../catalogue/index.md) · [Verification guide](../catalogue/verification.md)

The 13 ORTEC entries are [published as verified incumbents by MAMUT](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/main/CHANGELOG.md#2026-12-09); the original comparison costs below are historical. Each comparison uses the instance and cost definition in its linked dossier. Reported comparisons are fixed to the references identified in the dossiers; this is not a live leaderboard.

## Results

| # | Instance / scope | Comparator → new value | Evidence |
|---:|---|---|---|
| 1 | Covering design C(46,10,3) | 177 → 174 blocks | [Exact cover](../../designs/covering-designs/c46-k10-t3-174.md) |
| 2 | ORTEC 86f2c4bf | 241,552 → 241,544 | [Routes](../../../optimization/routing/ortec2022-vrptw/README.md) |
| 3 | ORTEC c7de4e2f | 191,528 → 191,503 | [Routes](../../../optimization/routing/ortec2022-vrptw/README.md) |
| 4 | ORTEC 4154709c | 260,855 → 260,845 | [Routes](../../../optimization/routing/ortec2022-vrptw/README.md) |
| 5 | ORTEC 067d6ec2 | 174,405 → 174,384 | [Routes](../../../optimization/routing/ortec2022-vrptw/README.md) |
| 6 | ORTEC 9d100d94 | 238,064 → 238,052 | [Routes](../../../optimization/routing/ortec2022-vrptw/ADDENDUM.md) |
| 7 | ORTEC e260d9dc | 231,793 → 231,753 | [Routes](../../../optimization/routing/ortec2022-vrptw/ADDENDUM.md) |
| 8 | ORTEC effcce2d | 122,825 → 122,738 | [Routes](../../../optimization/routing/ortec2022-vrptw/ADDENDUM.md) |
| 9 | Covering code K₉(8,5) | 117 → 113 words | [All words checked](../../codes-and-testing/covering-code/k9-8-5-113.md) |
| 10 | CVRPLib XTW-n280 | 42,967 → **42,839** (17 routes) | [CVRPLib history](https://galgos.inf.puc-rio.br/cvrplib/en/bounds/774) · [earlier witness, 42,966](../../../optimization/routing/cvrplib-xtw-n280/) |
| 11 | ORTEC 2e2ef021, curated MAMUT variant | 198,614 → 197,058 | [Routes](../../../optimization/routing/ortec2022-vrptw/BATCH3.md) |
| 12 | ORTEC fd32ebe8 | 127,913 → 127,844 | [Routes](../../../optimization/routing/ortec2022-vrptw/BATCH3.md) |
| 13 | QAPLIB tai256c | 44,738,918 → **44,749,290** certified lower bound | [Latest proof and earlier bounds](../../../optimization/assignment/quadratic-assignment/TAI256C-RESULTS.md) |
| 14 | Number of tests for nontrivial d-disjunct matrices | 0.92865 → 0.92873 leading coefficient (plus explicit linear terms) | [Proof for all positive integers d](../../codes-and-testing/group-testing/bound-92873.md) |
| 15 | ORTEC c0f56186 | 263,488 → 263,410 | [Routes](../../../optimization/routing/ortec2022-vrptw/BATCH4.md) |
| 16 | ORTEC d86faab0 | 165,117 → 165,102 | [Routes](../../../optimization/routing/ortec2022-vrptw/BATCH4.md) |
| 17 | ORTEC d0d70aec | 152,289 → 151,831 | [Routes](../../../optimization/routing/ortec2022-vrptw/BATCH5.md) |
| 18 | ORTEC db776df3 | 227,668 → 227,654 | [Routes](../../../optimization/routing/ortec2022-vrptw/BATCH6.md) |
| 19 | Poryos2026 Lyon, 500 customers | 256,769.316 → 256,760.567 m (35 routes) | [Routes](../../../optimization/routing/poryos2026-lyon/) |
| 20 | Poryos2026 San Francisco, 1,000 customers | 1,201,661.182 → 1,201,363.051 m (76 routes) | [Routes](../../../optimization/routing/poryos2026-san-francisco/) |

For tai256c, every optimum has no pair of selected orthogonal neighbors and hits every 2×2 square. The best feasible upper value used remains 44,759,294, so optimality is not proved.

Intermediate improvements to the same instance are listed once, at the strongest verified value. In particular the 175-block design, intermediate tai256c bounds and intermediate group-testing coefficients are not separate records. Routing costs are compared only within the same instance and objective; Poryos metres are Euclidean straight-line distances, not driven kilometres. Research and verification were AI-assisted.
